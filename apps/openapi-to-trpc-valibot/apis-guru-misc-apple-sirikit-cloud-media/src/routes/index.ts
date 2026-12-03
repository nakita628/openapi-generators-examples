import { initTRPC } from '@trpc/server'
import { configurationRouter } from './configuration'
import { intentRouter } from './intent'
import { queuesRouter } from './queues'

const t = initTRPC.create()

export const appRouter = t.router({
  configuration: configurationRouter,
  intent: intentRouter,
  queues: queuesRouter,
})
