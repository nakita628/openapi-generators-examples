import { initTRPC } from '@trpc/server'
import { companyRouter } from './company'

const t = initTRPC.create()

export const appRouter = t.router({ company: companyRouter })
