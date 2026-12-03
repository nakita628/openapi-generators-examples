import { initTRPC } from '@trpc/server'
import { v20180820Router } from './v20180820'

const t = initTRPC.create()

export const appRouter = t.router({ v20180820: v20180820Router })
