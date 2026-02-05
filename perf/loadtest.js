import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  scenarios: {
    load: {
      executor: "ramping-vus",
      startVUs: 0,
      stages: [
        { duration: "10s", target: 5 },
        { duration: "20s", target: 10 },
        { duration: "10s", target: 0 }
      ]
    }
  },
  thresholds: {
    http_req_failed: ["rate<0.01"],          // < 1% errors
    http_req_duration: ["p(95)<500"]         // 95% under 500ms
  }
};

const BASE_URL = __ENV.BASE_URL || "http://app:3000";

export default function () {
  const res = http.get(`${BASE_URL}/api/items`);

  check(res, {
    "status is 200": (r) => r.status === 200,
    "has items": (r) => JSON.parse(r.body).items?.length > 0
  });

  sleep(1);
}
