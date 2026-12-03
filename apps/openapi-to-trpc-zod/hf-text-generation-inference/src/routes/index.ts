import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { chatTokenizeRouter } from './chat-tokenize'
import { generateRouter } from './generate'
import { generateStreamRouter } from './generate-stream'
import { healthRouter } from './health'
import { infoRouter } from './info'
import { invocationsRouter } from './invocations'
import { metricsRouter } from './metrics'
import { tokenizeRouter } from './tokenize'
import { v1Router } from './v1'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  chatTokenize: chatTokenizeRouter,
  generate: generateRouter,
  generateStream: generateStreamRouter,
  health: healthRouter,
  info: infoRouter,
  invocations: invocationsRouter,
  metrics: metricsRouter,
  tokenize: tokenizeRouter,
  v1: v1Router,
})
