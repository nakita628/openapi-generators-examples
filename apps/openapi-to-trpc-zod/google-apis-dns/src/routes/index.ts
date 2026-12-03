import { initTRPC } from '@trpc/server'
import { dnsRouter } from './dns'

const t = initTRPC.create()

export const appRouter = t.router({ dns: dnsRouter })
