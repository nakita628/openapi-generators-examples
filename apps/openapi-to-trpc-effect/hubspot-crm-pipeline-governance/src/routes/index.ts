import { initTRPC } from '@trpc/server'
import { crmRouter } from './crm'

const t = initTRPC.create()

export const appRouter = t.router({ crm: crmRouter })
