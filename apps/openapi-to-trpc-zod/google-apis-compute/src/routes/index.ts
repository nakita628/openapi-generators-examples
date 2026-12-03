import { initTRPC } from '@trpc/server'
import { locationsRouter } from './locations'
import { projectsRouter } from './projects'

const t = initTRPC.create()

export const appRouter = t.router({ locations: locationsRouter, projects: projectsRouter })
