import { initTRPC } from '@trpc/server'
import { XAmzTargetAmazonForecastRuntimeQueryForecastRouter } from './x-amz-target-amazon-forecast-runtime-query-forecast'
import { XAmzTargetAmazonForecastRuntimeQueryWhatIfForecastRouter } from './x-amz-target-amazon-forecast-runtime-query-what-if-forecast'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAmazonForecastRuntimeQueryForecast: XAmzTargetAmazonForecastRuntimeQueryForecastRouter,
  XAmzTargetAmazonForecastRuntimeQueryWhatIfForecast:
    XAmzTargetAmazonForecastRuntimeQueryWhatIfForecastRouter,
})
