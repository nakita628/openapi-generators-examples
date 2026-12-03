import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { configRouter } from './config'
import { intakeRouter } from './intake'
import { opentelemetryProtoCollectorMetricsV1MetricsServiceRouter } from './opentelemetry-proto-collector-metrics-v1-metrics-service'
import { opentelemetryProtoCollectorTraceV1TraceServiceRouter } from './opentelemetry-proto-collector-trace-v1-trace-service'
import { opentelemetryProtoCollectorLogsV1LogsServiceRouter } from './opentelemetry-proto-collector-logs-v1-logs-service'
import { v1Router } from './v1'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  config: configRouter,
  intake: intakeRouter,
  opentelemetryProtoCollectorMetricsV1MetricsService:
    opentelemetryProtoCollectorMetricsV1MetricsServiceRouter,
  opentelemetryProtoCollectorTraceV1TraceService:
    opentelemetryProtoCollectorTraceV1TraceServiceRouter,
  opentelemetryProtoCollectorLogsV1LogsService: opentelemetryProtoCollectorLogsV1LogsServiceRouter,
  v1: v1Router,
})
