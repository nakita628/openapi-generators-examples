import { initTRPC } from '@trpc/server'
import { apiRouter } from './api'
import { readyRouter } from './ready'
import { healthRouter } from './health'
import { inviteRouter } from './invite'
import { authRouter } from './auth'
import { edgeRouter } from './edge'

const t = initTRPC.create()

export const appRouter = t.router({
  api: apiRouter,
  ready: readyRouter,
  health: healthRouter,
  invite: inviteRouter,
  auth: authRouter,
  edge: edgeRouter,
})
