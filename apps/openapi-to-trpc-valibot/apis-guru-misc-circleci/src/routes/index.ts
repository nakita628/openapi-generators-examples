import { initTRPC } from '@trpc/server'
import { meRouter } from './me'
import { projectRouter } from './project'
import { projectsRouter } from './projects'
import { recentBuildsRouter } from './recent-builds'
import { userRouter } from './user'

const t = initTRPC.create()

export const appRouter = t.router({
  me: meRouter,
  project: projectRouter,
  projects: projectsRouter,
  recentBuilds: recentBuildsRouter,
  user: userRouter,
})
