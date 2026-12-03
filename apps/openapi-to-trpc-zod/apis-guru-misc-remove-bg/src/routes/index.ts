import { initTRPC } from '@trpc/server'
import { accountRouter } from './account'
import { improveRouter } from './improve'
import { removebgRouter } from './removebg'

const t = initTRPC.create()

export const appRouter = t.router({
  account: accountRouter,
  improve: improveRouter,
  removebg: removebgRouter,
})
