# Calculator

A simple web calculator, packaged with Docker and deployed to Kubernetes (minikube).

| Path | Contents |
| --- | --- |
| `app/` | The calculator page (HTML, CSS, JavaScript) |
| `test/` | Tests for the calculator logic |
| `Dockerfile` | Builds an nginx image that serves `app/` |
| `k8s/calculator.yaml` | Namespace, Deployment (2 replicas) and Service |

## Run the tests

Requires Node.js 18 or later.

```bash
node --test test/
```

## Run with Docker

```bash
docker build -t calculator:1.0.0 .
docker run --rm -p 8080:80 calculator:1.0.0
```

Open http://localhost:8080.

## Deploy to minikube

```bash
minikube start
docker build -t calculator:1.0.0 .
minikube image load calculator:1.0.0
kubectl apply -f k8s/calculator.yaml
kubectl -n calculator rollout status deployment/calculator
minikube service calculator -n calculator
```

The last command opens the app in a browser.

To remove it:

```bash
kubectl delete -f k8s/calculator.yaml
```
