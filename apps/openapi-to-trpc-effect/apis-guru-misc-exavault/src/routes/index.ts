import { initTRPC } from '@trpc/server'
import { accountRouter } from './account'
import { activityRouter } from './activity'
import { emailListsRouter } from './email-lists'
import { emailRouter } from './email'
import { formsRouter } from './forms'
import { notificationsRouter } from './notifications'
import { recipientsRouter } from './recipients'
import { resourcesRouter } from './resources'
import { sharesRouter } from './shares'
import { sshKeysRouter } from './ssh-keys'
import { usersRouter } from './users'
import { webhooksRouter } from './webhooks'

const t = initTRPC.create()

export const appRouter = t.router({
  account: accountRouter,
  activity: activityRouter,
  emailLists: emailListsRouter,
  email: emailRouter,
  forms: formsRouter,
  notifications: notificationsRouter,
  recipients: recipientsRouter,
  resources: resourcesRouter,
  shares: sharesRouter,
  sshKeys: sshKeysRouter,
  users: usersRouter,
  webhooks: webhooksRouter,
})
