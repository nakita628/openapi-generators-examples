import { initTRPC } from '@trpc/server'
import { getemailinfoRouter } from './getemailinfo'

const t = initTRPC.create()

export const appRouter = t.router({ getemailinfo: getemailinfoRouter })
