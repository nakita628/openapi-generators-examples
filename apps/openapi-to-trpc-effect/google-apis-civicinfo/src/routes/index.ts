import { initTRPC } from '@trpc/server'
import { civicinfoRouter } from './civicinfo'

const t = initTRPC.create()

export const appRouter = t.router({ civicinfo: civicinfoRouter })
