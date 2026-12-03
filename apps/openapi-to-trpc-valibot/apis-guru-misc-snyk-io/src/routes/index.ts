import { initTRPC } from '@trpc/server'
import { groupRouter } from './group'
import { monitorRouter } from './monitor'
import { orgRouter } from './org'
import { orgsRouter } from './orgs'
import { reportingRouter } from './reporting'
import { testRouter } from './test'
import { userRouter } from './user'

const t = initTRPC.create()

export const appRouter = t.router({
  group: groupRouter,
  monitor: monitorRouter,
  org: orgRouter,
  orgs: orgsRouter,
  reporting: reportingRouter,
  test: testRouter,
  user: userRouter,
})
