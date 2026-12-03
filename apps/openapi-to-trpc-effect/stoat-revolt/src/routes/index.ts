import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { usersRouter } from './users'
import { botsRouter } from './bots'
import { channelsRouter } from './channels'
import { serversRouter } from './servers'
import { invitesRouter } from './invites'
import { customRouter } from './custom'
import { safetyRouter } from './safety'
import { authRouter } from './auth'
import { onboardRouter } from './onboard'
import { policyRouter } from './policy'
import { pushRouter } from './push'
import { syncRouter } from './sync'
import { webhooksRouter } from './webhooks'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  users: usersRouter,
  bots: botsRouter,
  channels: channelsRouter,
  servers: serversRouter,
  invites: invitesRouter,
  custom: customRouter,
  safety: safetyRouter,
  auth: authRouter,
  onboard: onboardRouter,
  policy: policyRouter,
  push: pushRouter,
  sync: syncRouter,
  webhooks: webhooksRouter,
})
