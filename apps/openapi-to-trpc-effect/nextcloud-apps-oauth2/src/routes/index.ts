import { initTRPC } from '@trpc/server'
import { indexPhpRouter } from './index-php'

const t = initTRPC.create()

export const appRouter = t.router({ indexPhp: indexPhpRouter })
