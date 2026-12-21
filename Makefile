.PHONY: install dev build start lint

install:
	npm ci

dev:
	npm run dev

build:
	npm run build

start:
	npx start-server -s ./dist

lint:
	npm run lint