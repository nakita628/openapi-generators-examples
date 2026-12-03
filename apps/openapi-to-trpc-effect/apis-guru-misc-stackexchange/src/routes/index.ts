import { initTRPC } from '@trpc/server'
import { accessTokensRouter } from './access-tokens'
import { answersRouter } from './answers'
import { appsRouter } from './apps'
import { badgesRouter } from './badges'
import { commentsRouter } from './comments'
import { errorsRouter } from './errors'
import { eventsRouter } from './events'
import { filtersRouter } from './filters'
import { inboxRouter } from './inbox'
import { infoRouter } from './info'
import { meRouter } from './me'
import { notificationsRouter } from './notifications'
import { postsRouter } from './posts'
import { privilegesRouter } from './privileges'
import { questionsRouter } from './questions'
import { revisionsRouter } from './revisions'
import { searchRouter } from './search'
import { similarRouter } from './similar'
import { sitesRouter } from './sites'
import { suggestedEditsRouter } from './suggested-edits'
import { tagsRouter } from './tags'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  accessTokens: accessTokensRouter,
  answers: answersRouter,
  apps: appsRouter,
  badges: badgesRouter,
  comments: commentsRouter,
  errors: errorsRouter,
  events: eventsRouter,
  filters: filtersRouter,
  inbox: inboxRouter,
  info: infoRouter,
  me: meRouter,
  notifications: notificationsRouter,
  posts: postsRouter,
  privileges: privilegesRouter,
  questions: questionsRouter,
  revisions: revisionsRouter,
  search: searchRouter,
  similar: similarRouter,
  sites: sitesRouter,
  suggestedEdits: suggestedEditsRouter,
  tags: tagsRouter,
  users: usersRouter,
})
