import { initTRPC } from '@trpc/server'
import { tailnetRouter } from './tailnet'
import { deviceRouter } from './device'
import { userInvitesRouter } from './user-invites'
import { deviceInvitesRouter } from './device-invites'
import { postureRouter } from './posture'
import { usersRouter } from './users'
import { webhooksRouter } from './webhooks'
import { organizationsRouter } from './organizations'

const t = initTRPC.create()

export const appRouter = t.router({
  tailnet: tailnetRouter,
  device: deviceRouter,
  userInvites: userInvitesRouter,
  deviceInvites: deviceInvitesRouter,
  posture: postureRouter,
  users: usersRouter,
  webhooks: webhooksRouter,
  organizations: organizationsRouter,
})
