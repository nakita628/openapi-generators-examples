import { initTRPC } from '@trpc/server'
import { budgetsRouter } from './budgets'
import { userRouter } from './user'

const t = initTRPC.create()

export const appRouter = t.router({ budgets: budgetsRouter, user: userRouter })
