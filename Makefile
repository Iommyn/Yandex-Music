.DEFAULT_GOAL := help

PORT ?= 5173

.PHONY: help setup install dev build preview lint lint-fix check clean

help:
	@echo "make setup    установить зависимости по package-lock.json"
	@echo "make dev      dev-сервер на http://localhost:$(PORT)"
	@echo "make build    сборка в dist"
	@echo "make preview  локальный просмотр сборки"
	@echo "make lint     проверка ESLint"
	@echo "make lint-fix автоисправление ESLint"
	@echo "make check    lint и build, как в CI"
	@echo "make clean    удалить dist и node_modules"

setup: install

install:
	npm ci

dev:
	npx vite --port $(PORT)

build:
	npm run build

preview:
	npm run preview

lint:
	npm run lint

lint-fix:
	npx eslint . --fix

check: lint build

clean:
	rm -rf dist node_modules
