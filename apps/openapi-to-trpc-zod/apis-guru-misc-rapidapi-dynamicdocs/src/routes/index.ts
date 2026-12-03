import { initTRPC } from '@trpc/server'
import { templatesRouter } from './templates'

const t = initTRPC.create()

export const appRouter = t.router({ templates: templatesRouter })
