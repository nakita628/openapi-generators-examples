import { initTRPC } from '@trpc/server'
import { v1Router } from './v1'
import { authRouter } from './auth'
import { oauth2Router } from './oauth2'
import { agentsRouter } from './agents'
import { arizePhoenixVersionRouter } from './arize-phoenix-version'
import { healthzRouter } from './healthz'
import { readyzRouter } from './readyz'

const t = initTRPC.create()

export const appRouter = t.router({
  v1: v1Router,
  auth: authRouter,
  oauth2: oauth2Router,
  agents: agentsRouter,
  arizePhoenixVersion: arizePhoenixVersionRouter,
  healthz: healthzRouter,
  readyz: readyzRouter,
})
