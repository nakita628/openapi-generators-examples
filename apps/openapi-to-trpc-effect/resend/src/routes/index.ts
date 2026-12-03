import { initTRPC } from '@trpc/server'
import { emailsRouter } from './emails'
import { domainsRouter } from './domains'
import { apiKeysRouter } from './api-keys'
import { oauthRouter } from './oauth'
import { templatesRouter } from './templates'
import { audiencesRouter } from './audiences'
import { contactsRouter } from './contacts'
import { broadcastsRouter } from './broadcasts'
import { webhooksRouter } from './webhooks'
import { segmentsRouter } from './segments'
import { topicsRouter } from './topics'
import { contactPropertiesRouter } from './contact-properties'
import { logsRouter } from './logs'
import { automationsRouter } from './automations'
import { eventsRouter } from './events'
import { suppressionsRouter } from './suppressions'
import { usageRouter } from './usage'
import { inboxesRouter } from './inboxes'

const t = initTRPC.create()

export const appRouter = t.router({
  emails: emailsRouter,
  domains: domainsRouter,
  apiKeys: apiKeysRouter,
  oauth: oauthRouter,
  templates: templatesRouter,
  audiences: audiencesRouter,
  contacts: contactsRouter,
  broadcasts: broadcastsRouter,
  webhooks: webhooksRouter,
  segments: segmentsRouter,
  topics: topicsRouter,
  contactProperties: contactPropertiesRouter,
  logs: logsRouter,
  automations: automationsRouter,
  events: eventsRouter,
  suppressions: suppressionsRouter,
  usage: usageRouter,
  inboxes: inboxesRouter,
})
