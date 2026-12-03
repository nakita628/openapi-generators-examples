import { initTRPC } from '@trpc/server'
import { marketingRouter } from './marketing'

const t = initTRPC.create()

export const appRouter = t.router({ marketing: marketingRouter })
