import { initTRPC } from '@trpc/server'
import { keyRouter } from './key'
import { loginRouter } from './login'
import { scopeRouter } from './scope'

const t = initTRPC.create()

export const appRouter = t.router({ key: keyRouter, login: loginRouter, scope: scopeRouter })
