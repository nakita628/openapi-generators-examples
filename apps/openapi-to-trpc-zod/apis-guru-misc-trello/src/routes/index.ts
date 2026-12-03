import { initTRPC } from '@trpc/server'
import { actionsRouter } from './actions'
import { batchRouter } from './batch'
import { boardsRouter } from './boards'
import { cardsRouter } from './cards'
import { checklistsRouter } from './checklists'
import { labelsRouter } from './labels'
import { listsRouter } from './lists'
import { membersRouter } from './members'
import { notificationsRouter } from './notifications'
import { organizationsRouter } from './organizations'
import { searchRouter } from './search'
import { sessionsRouter } from './sessions'
import { tokensRouter } from './tokens'
import { typesRouter } from './types'
import { webhooksRouter } from './webhooks'

const t = initTRPC.create()

export const appRouter = t.router({
  actions: actionsRouter,
  batch: batchRouter,
  boards: boardsRouter,
  cards: cardsRouter,
  checklists: checklistsRouter,
  labels: labelsRouter,
  lists: listsRouter,
  members: membersRouter,
  notifications: notificationsRouter,
  organizations: organizationsRouter,
  search: searchRouter,
  sessions: sessionsRouter,
  tokens: tokensRouter,
  types: typesRouter,
  webhooks: webhooksRouter,
})
