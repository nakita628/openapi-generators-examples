import { initTRPC } from '@trpc/server'
import { healthRouter } from './health'
import { migrateRouter } from './migrate'
import { docsRouter } from './docs'
import { routeRouter } from './route'
import { userRouter } from './user'
import { connRouter } from './conn'
import { channelRouter } from './channel'
import { tmpchannelRouter } from './tmpchannel'
import { messageRouter } from './message'
import { messagesRouter } from './messages'
import { conversationsRouter } from './conversations'
import { conversationRouter } from './conversation'
import { connzRouter } from './connz'
import { varzRouter } from './varz'
import { tagRouter } from './tag'
import { tagsRouter } from './tags'
import { managerRouter } from './manager'

const t = initTRPC.create()

export const appRouter = t.router({
  health: healthRouter,
  migrate: migrateRouter,
  docs: docsRouter,
  route: routeRouter,
  user: userRouter,
  conn: connRouter,
  channel: channelRouter,
  tmpchannel: tmpchannelRouter,
  message: messageRouter,
  messages: messagesRouter,
  conversations: conversationsRouter,
  conversation: conversationRouter,
  connz: connzRouter,
  varz: varzRouter,
  tag: tagRouter,
  tags: tagsRouter,
  manager: managerRouter,
})
