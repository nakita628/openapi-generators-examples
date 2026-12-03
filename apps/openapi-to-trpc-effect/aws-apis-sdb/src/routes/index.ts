import { initTRPC } from '@trpc/server'
import { ActionBatchDeleteAttributesRouter } from './action-batch-delete-attributes'
import { ActionBatchPutAttributesRouter } from './action-batch-put-attributes'
import { ActionCreateDomainRouter } from './action-create-domain'
import { ActionDeleteAttributesRouter } from './action-delete-attributes'
import { ActionDeleteDomainRouter } from './action-delete-domain'
import { ActionDomainMetadataRouter } from './action-domain-metadata'
import { ActionGetAttributesRouter } from './action-get-attributes'
import { ActionListDomainsRouter } from './action-list-domains'
import { ActionPutAttributesRouter } from './action-put-attributes'
import { ActionSelectRouter } from './action-select'

const t = initTRPC.create()

export const appRouter = t.router({
  ActionBatchDeleteAttributes: ActionBatchDeleteAttributesRouter,
  ActionBatchPutAttributes: ActionBatchPutAttributesRouter,
  ActionCreateDomain: ActionCreateDomainRouter,
  ActionDeleteAttributes: ActionDeleteAttributesRouter,
  ActionDeleteDomain: ActionDeleteDomainRouter,
  ActionDomainMetadata: ActionDomainMetadataRouter,
  ActionGetAttributes: ActionGetAttributesRouter,
  ActionListDomains: ActionListDomainsRouter,
  ActionPutAttributes: ActionPutAttributesRouter,
  ActionSelect: ActionSelectRouter,
})
