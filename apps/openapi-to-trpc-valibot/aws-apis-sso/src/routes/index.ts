import { initTRPC } from '@trpc/server'
import { federationRouter } from './federation'
import { assignmentRouter } from './assignment'
import { logoutXAmzSsoBearerTokenRouter } from './logout-x-amz-sso-bearer-token'

const t = initTRPC.create()

export const appRouter = t.router({
  federation: federationRouter,
  assignment: assignmentRouter,
  logoutXAmzSsoBearerToken: logoutXAmzSsoBearerTokenRouter,
})
