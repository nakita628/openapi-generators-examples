import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { courseMappingsRouter } from './course-mappings'
import { coursesRouter } from './courses'
import { offeringsRouter } from './offerings'
import { orgRouter } from './org'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  courseMappings: courseMappingsRouter,
  courses: coursesRouter,
  offerings: offeringsRouter,
  org: orgRouter,
  users: usersRouter,
})
