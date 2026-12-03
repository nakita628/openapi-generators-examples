import { initTRPC } from '@trpc/server'
import { aggregateRouter } from './aggregate'
import { predictRouter } from './predict'
import { routeRouter } from './route'
import { sendFeedbackRouter } from './send-feedback'
import { transformInputRouter } from './transform-input'
import { transformOutputRouter } from './transform-output'

const t = initTRPC.create()

export const appRouter = t.router({
  aggregate: aggregateRouter,
  predict: predictRouter,
  route: routeRouter,
  sendFeedback: sendFeedbackRouter,
  transformInput: transformInputRouter,
  transformOutput: transformOutputRouter,
})
