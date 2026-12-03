import { initTRPC } from '@trpc/server'
import { allowlistsRouter } from './allowlists'
import { exportsRouter } from './exports'
import { ipsRouter } from './ips'
import { inboundRouter } from './inbound'
import { mctemplatesRouter } from './mctemplates'
import { messagesRouter } from './messages'
import { metadataRouter } from './metadata'
import { rejectsRouter } from './rejects'
import { sendersRouter } from './senders'
import { subaccountsRouter } from './subaccounts'
import { tagsRouter } from './tags'
import { templatesRouter } from './templates'
import { urlsRouter } from './urls'
import { usersRouter } from './users'
import { webhooksRouter } from './webhooks'

const t = initTRPC.create()

export const appRouter = t.router({
  allowlists: allowlistsRouter,
  exports: exportsRouter,
  ips: ipsRouter,
  inbound: inboundRouter,
  mctemplates: mctemplatesRouter,
  messages: messagesRouter,
  metadata: metadataRouter,
  rejects: rejectsRouter,
  senders: sendersRouter,
  subaccounts: subaccountsRouter,
  tags: tagsRouter,
  templates: templatesRouter,
  urls: urlsRouter,
  users: usersRouter,
  webhooks: webhooksRouter,
})
