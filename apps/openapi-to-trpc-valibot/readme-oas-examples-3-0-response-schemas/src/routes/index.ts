import { initTRPC } from '@trpc/server'
import { anythingRouter } from './anything'
import { multipleResponsesRouter } from './multiple-responses'

const t = initTRPC.create()

export const appRouter = t.router({
  anything: anythingRouter,
  multipleResponses: multipleResponsesRouter,
})
