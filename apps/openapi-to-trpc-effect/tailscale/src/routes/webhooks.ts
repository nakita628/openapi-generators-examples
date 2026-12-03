import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SubscriptionsSchema, WebhookSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooksEndpointId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ endpointId: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksEndpointId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ endpointId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhooksEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpointId: Schema.String,
          subscriptions: Schema.optionalKey(SubscriptionsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksEndpointIdTest: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ endpointId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksEndpointIdRotate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ endpointId: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
