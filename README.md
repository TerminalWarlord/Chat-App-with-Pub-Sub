# Chat-App-with-Pub-Sub
A backend for chatting app with websocket and redis, pub/sub for scaling. It is a dummy project to learn and practice Pub/Sub architecture.

## Pub/Sub Architecture

![Pub/Sub Architecture](docs/pub-sub.png)

## Setup
1. Start redis server using docker
```sh
docker run -d \
  --name my-redis \
  -v redis_data:/data \
  redis \
  redis-server --save 60 1 --loglevel warning
```

2. [Optional] Open `redis-cli` using inside the container
```sh
docker exec -it my-redis sh
redis-cli
# subscribe to channel room1 with no timeout
SUBSCRIBE room1
# publish "Hello World" to room1
PUBLISH room1 "Hello world"
```
3. Install node packages
```sh
npm i
```
4. Run the server
```sh
npm start
```


## Contributing

Contributions are welcome! Feel free to fork the repository and submit a pull request.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.