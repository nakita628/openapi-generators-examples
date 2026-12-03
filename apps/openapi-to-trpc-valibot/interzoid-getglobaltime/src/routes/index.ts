import { initTRPC } from '@trpc/server'
import { getglobaltimeRouter } from './getglobaltime'

const t = initTRPC.create()

export const appRouter = t.router({ getglobaltime: getglobaltimeRouter })
