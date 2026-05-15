import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import UI from '@/components/UI';

// framer-motion's AnimatePresence / motion.div must work in jsdom.
// next/jest config already handles module transforms via next/jest.js.

describe('UI component', () => {
  // TC-01 — bio modal hidden when showBio is false
  it('does not render the bio modal when showBio is false', () => {
    render(<UI showBio={false} onCloseBio={jest.fn()} />);

    expect(screen.queryByRole('heading', { name: /systems architect/i })).not.toBeInTheDocument();
  });

  // TC-02 — bio modal renders when showBio is true
  it('renders the bio modal with correct content when showBio is true', () => {
    render(<UI showBio={true} onCloseBio={jest.fn()} />);

    expect(screen.getByRole('heading', { name: /systems architect/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /view projects/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /contact me/i })).toBeInTheDocument();
  });

  // TC-03 — close button fires onCloseBio exactly once
  it('calls onCloseBio when the close button is clicked', async () => {
    const onCloseBio = jest.fn();
    render(<UI showBio={true} onCloseBio={onCloseBio} />);

    const closeButton = screen.getByRole('button', { name: /close bio/i });
    await userEvent.click(closeButton);

    expect(onCloseBio).toHaveBeenCalledTimes(1);
  });

  // TC-04 — HUD elements always render regardless of showBio
  it('renders HUD elements when showBio is false', () => {
    render(<UI showBio={false} onCloseBio={jest.fn()} />);

    expect(screen.getByText(/command/i)).toBeInTheDocument();
    expect(screen.getByText(/center/i)).toBeInTheDocument();
  });

  it('renders HUD elements when showBio is true', () => {
    render(<UI showBio={true} onCloseBio={jest.fn()} />);

    expect(screen.getByText(/command/i)).toBeInTheDocument();
    expect(screen.getByText(/center/i)).toBeInTheDocument();
  });
});
