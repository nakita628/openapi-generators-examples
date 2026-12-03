import { initTRPC } from '@trpc/server'
import { androidenterpriseRouter } from './androidenterprise'

const t = initTRPC.create()

export const appRouter = t.router({ androidenterprise: androidenterpriseRouter })
