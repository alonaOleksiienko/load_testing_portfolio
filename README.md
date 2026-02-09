```md
# Load Testing Portfolio (k6 + Docker)

This repository contains a small, realistic performance testing project built with k6 and Docker.
It demonstrates how API load testing can be implemented with clear scenarios, SLA thresholds, and CI-ready execution.

The project is intentionally minimal to keep the focus on performance testing practices, not application complexity.

## What this project demonstrates

- API performance testing using k6
- Ramping load scenarios with virtual users
- Service level objectives enforced through thresholds
- Clear pass/fail criteria for performance regressions
- Dockerized application under test
- CI-friendly test execution

## Project structure

```

.
├── app/                    # Application under test
├── perf/
│   ├── load_test.js        # k6 load test script
│   └── results/            # Test results (git-ignored)
├── docker-compose.yml      # Runs the app locally
└── README.md

````

## Application endpoints

The load test targets the following API endpoints:

- GET /health  
  Returns application health status

- GET /api/items  
  Returns a JSON response containing an items array

## Prerequisites

- Docker Desktop
- k6

Install k6 on macOS:

```bash
brew install k6
````

## Run the application locally

Start the application using Docker Compose:

```bash
docker compose up -d --build
```

Verify that the application is running:

```bash
curl -i http://localhost:3000/health
curl -i http://localhost:3000/api/items
```

Both requests should return 200 OK.

## Run the load test

Execute the k6 load test against the running application:

```bash
k6 run -e BASE_URL=http://localhost:3000 perf/load_test.js
```

## Export test results (optional)

To export a test summary file:

```bash
mkdir -p perf/results
k6 run \
  -e BASE_URL=http://localhost:3000 \
  --summary-export=perf/results/summary.json \
  perf/load_test.js
```

The perf/results directory is excluded from version control.

## Load test configuration

Scenario

* Executor: ramping-vus
* Virtual users ramp from 0 to 10 and back to 0
* Total test duration: approximately 40 seconds

Thresholds (SLA)

* http_req_failed < 1%
* p(95) < 500ms

If any threshold is exceeded, k6 exits with a non-zero status code, making the test suitable for CI/CD pipelines.

## Purpose of this project

This project is part of a QA portfolio and demonstrates:

* Understanding of performance testing fundamentals
* Ability to design and implement k6 load tests
* Practical use of thresholds to detect performance regressions
* Readiness for CI/CD integration

## Possible improvements

* Add smoke, stress, and soak test scenarios
* Add a GitHub Actions pipeline
* Generate HTML performance reports
* Integrate metrics visualization with Grafana or InfluxDB

## Author

Alona Oleksiienko
QA / Automation Engineer

```
```
