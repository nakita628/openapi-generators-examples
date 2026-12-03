import { initTRPC } from '@trpc/server'
import { projectsRouter } from './projects'
import { rootRouter } from './root'

const t = initTRPC.create()

export const appRouter = t.router({ projects: projectsRouter, root: rootRouter })
