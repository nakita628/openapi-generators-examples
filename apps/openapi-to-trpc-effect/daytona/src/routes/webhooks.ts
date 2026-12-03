import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WebhookAppPortalAccessSchema, WebhookInitializationStatusSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  postWebhooksOrganizationsOrganizationIdAppPortalAccess: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebhookAppPortalAccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksOrganizationsOrganizationIdInitializationStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebhookInitializationStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksOrganizationsOrganizationIdInitialize: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebhookInitializationStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksOrganizationsOrganizationIdRefreshEndpoints: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
