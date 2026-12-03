import { initTRPC } from '@trpc/server'
import { applicationsRouter } from './applications'

const t = initTRPC.create()

export const appRouter = t.router({ applications: applicationsRouter })
