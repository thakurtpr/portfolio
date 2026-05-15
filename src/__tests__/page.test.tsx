import React from 'react';
import { render, screen, act } from '@testing-library/react';
import Home from '@/app/page';

// Make next/dynamic synchronous in tests so the Scene mock renders immediately.
// jest.mock is hoisted by Babel, so @/components/Scene mock is registered before this runs.
jest.mock('next/dynamic', () => ({
  __esModule: true,
  default: (_fn: unknown, _opts: unknown) => {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    return require('@/components/Scene').default;
  },
}));

// Capture Scene props so tests can drive state changes.
let capturedSceneProps: {
  onCoreClick?: () => void;
  onTerminalClick?: (id: string | null) => void;
  activeTerminal?: string | null;
} = {};

jest.mock('@/components/Scene', () => ({
  __esModule: true,
  default: function MockScene(props: {
    onCoreClick: () => void;
    onTerminalClick: (id: string | null) => void;
    activeTerminal: string | null;
  }) {
    capturedSceneProps = props;
    return <div data-testid="mock-scene" />;
  },
}));

beforeEach(() => {
  capturedSceneProps = {};
});

describe('Home page', () => {
  // TC-05 — page renders without crash
  it('renders without throwing', () => {
    render(<Home />);
    expect(screen.getByTestId('mock-scene')).toBeInTheDocument();
  });

  // TC-06 — handleCoreClick sets showBio to true
  it('shows the bio modal after onCoreClick is fired', () => {
    render(<Home />);

    expect(screen.queryByRole('heading', { name: /systems architect/i })).not.toBeInTheDocument();

    act(() => {
      capturedSceneProps.onCoreClick?.();
    });

    expect(screen.getByRole('heading', { name: /systems architect/i })).toBeInTheDocument();
  });

  // TC-07 — handleTerminalClick sets activeTerminal, does not open bio
  it('passes updated activeTerminal to Scene after onTerminalClick', () => {
    render(<Home />);

    act(() => {
      capturedSceneProps.onTerminalClick?.('systems');
    });

    // Bio modal should not be open
    expect(screen.queryByRole('heading', { name: /systems architect/i })).not.toBeInTheDocument();
    // Scene receives the updated prop on next render
    expect(capturedSceneProps.activeTerminal).toBe('systems');
  });

  // TC-08 — clicking a terminal while bio is open closes the bio (P1)
  it('closes the bio modal when a terminal is clicked', () => {
    render(<Home />);

    // Open bio
    act(() => {
      capturedSceneProps.onCoreClick?.();
    });
    expect(screen.getByRole('heading', { name: /systems architect/i })).toBeInTheDocument();

    // Click a terminal
    act(() => {
      capturedSceneProps.onTerminalClick?.('devops');
    });

    // Bio should be gone
    expect(screen.queryByRole('heading', { name: /systems architect/i })).not.toBeInTheDocument();
  });
});
