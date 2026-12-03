import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WebhookAppPortalAccessSchema, WebhookInitializationStatusSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  postWebhooksOrganizationsOrganizationIdAppPortalAccess: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(WebhookAppPortalAccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksOrganizationsOrganizationIdInitializationStatus: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(WebhookInitializationStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksOrganizationsOrganizationIdInitialize: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(WebhookInitializationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksOrganizationsOrganizationIdRefreshEndpoints: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
