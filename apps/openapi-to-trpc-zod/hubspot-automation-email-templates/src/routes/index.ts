import { initTRPC } from '@trpc/server'
import { automationRouter } from './automation'

const t = initTRPC.create()

export const appRouter = t.router({ automation: automationRouter })
