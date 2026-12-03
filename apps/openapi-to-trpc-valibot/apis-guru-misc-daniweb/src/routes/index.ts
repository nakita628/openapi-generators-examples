import { initTRPC } from '@trpc/server'
import { appsRouter } from './apps'
import { audiencesRouter } from './audiences'
import { autocompletesRouter } from './autocompletes'
import { conversationsRouter } from './conversations'
import { groupsRouter } from './groups'
import { industriesRouter } from './industries'
import { markdownRouter } from './markdown'
import { messagesRouter } from './messages'
import { positionsRouter } from './positions'
import { usersRouter } from './users'
import { webhooksRouter } from './webhooks'

const t = initTRPC.create()

export const appRouter = t.router({
  apps: appsRouter,
  audiences: audiencesRouter,
  autocompletes: autocompletesRouter,
  conversations: conversationsRouter,
  groups: groupsRouter,
  industries: industriesRouter,
  markdown: markdownRouter,
  messages: messagesRouter,
  positions: positionsRouter,
  users: usersRouter,
  webhooks: webhooksRouter,
})
