.PHONY: help up down build rebuild logs ps restart clean

help:
	@echo "WebGenix Docker commands:"
	@echo "  make up       Start the application containers"
	@echo "  make down     Stop the containers"
	@echo "  make build    Pull published client and server images"
	@echo "  make rebuild  Pull images and restart the application"
	@echo "  make logs     Follow container logs"
	@echo "  make ps       Show container status"
	@echo "  make restart  Restart the containers"
	@echo "  make clean    Stop containers and remove MongoDB data"

up:
	docker compose up -d

down:
	docker compose down

build:
	docker compose pull client server

rebuild:
	docker compose down
	docker compose pull client server
	docker compose up -d

logs:
	docker compose logs -f

ps:
	docker compose ps

restart:
	docker compose restart

clean:
	docker compose down --volumes --remove-orphans
