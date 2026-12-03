import { initTRPC } from '@trpc/server'
import { authRouter } from './auth'
import { belegeRouter } from './belege'
import { exportRouter } from './export'
import { registrierkassenRouter } from './registrierkassen'

const t = initTRPC.create()

export const appRouter = t.router({
  auth: authRouter,
  belege: belegeRouter,
  export: exportRouter,
  registrierkassen: registrierkassenRouter,
})
