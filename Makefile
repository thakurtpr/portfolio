.PHONY: install dev test build lint clean

install:
	npm install

dev:
	npm run dev

test:
	npm test

build:
	npm run build

lint:
	npm run lint

clean:
	rm -rf .next coverage
