A small project to build a POC for redis-streams processing.

## Dependencies

### Server
A simple API for enqueuing jobs and monitoring lag

### Worker One / Two
Two separate (unrelated) worker groups that can work in parallel

## Commands

```
./enqueue.sh <number>
```
Enqueues a number of jobs. Each worker group will process them at most once, you can spin up multiple workers if you want to improve the processing speed.


```
./lag.sh
```
Monitors the processing lag. You can see what workers are active, and what workers are currently processing the payload.

## How to bootstrap the project?

```
> docker compose up -d
> # 1. start the api
> node ./server/index.js
> # 2. start workers (you can run these multiple times to improve processing speed)
> node ./worker-one/index.js
> node ./worker-two/index.js 
> # 3. Enqueue jobs
> ./enqueue.sh 500
> # 4. Monitor lag
> ./lag.sh
```

[](./assets//processing-lag.png)
[](./assets/worker-logs.png)