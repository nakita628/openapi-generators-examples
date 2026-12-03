import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WebhookAppPortalAccessSchema, WebhookInitializationStatusSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  postWebhooksOrganizationsOrganizationIdAppPortalAccess: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .output(WebhookAppPortalAccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksOrganizationsOrganizationIdInitializationStatus: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .output(WebhookInitializationStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksOrganizationsOrganizationIdInitialize: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .output(WebhookInitializationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksOrganizationsOrganizationIdRefreshEndpoints: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
