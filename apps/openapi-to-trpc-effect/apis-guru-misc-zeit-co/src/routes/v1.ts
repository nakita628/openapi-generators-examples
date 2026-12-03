import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WebhookSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1IntegrationsWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(WebhookSchema).annotate({
          description: 'An Array of webhooks for the given account',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IntegrationsWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamId: Schema.optionalKey(Schema.String),
          name: Schema.String.annotate({ description: 'A name to assign to the webhook' }),
          url: Schema.String.annotate({
            description: 'The URL ZEIT will post to when events happen',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1IntegrationsWebhooksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.optionalKey(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
