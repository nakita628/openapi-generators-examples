import { initTRPC } from '@trpc/server'
import { actionsRouter } from './actions'
import { applicationsRouter } from './applications'
import { batchRouter } from './batch'
import { boardsRouter } from './boards'
import { cardsRouter } from './cards'
import { checklistsRouter } from './checklists'
import { customFieldsRouter } from './custom-fields'
import { emojiRouter } from './emoji'
import { enterprisesRouter } from './enterprises'
import { labelsRouter } from './labels'
import { listsRouter } from './lists'
import { membersRouter } from './members'
import { notificationsRouter } from './notifications'
import { organizationsRouter } from './organizations'
import { pluginsRouter } from './plugins'
import { searchRouter } from './search'
import { tokensRouter } from './tokens'
import { webhooksRouter } from './webhooks'

const t = initTRPC.create()

export const appRouter = t.router({
  actions: actionsRouter,
  applications: applicationsRouter,
  batch: batchRouter,
  boards: boardsRouter,
  cards: cardsRouter,
  checklists: checklistsRouter,
  customFields: customFieldsRouter,
  emoji: emojiRouter,
  enterprises: enterprisesRouter,
  labels: labelsRouter,
  lists: listsRouter,
  members: membersRouter,
  notifications: notificationsRouter,
  organizations: organizationsRouter,
  plugins: pluginsRouter,
  search: searchRouter,
  tokens: tokensRouter,
  webhooks: webhooksRouter,
})
