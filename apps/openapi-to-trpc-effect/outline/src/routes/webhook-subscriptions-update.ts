import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { WebhookSubscriptionSchema } from '../components'

const t = initTRPC.create()

export const webhookSubscriptionsUpdateRouter = t.router({
  postWebhookSubscriptionsUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique identifier for the webhook subscription.',
          }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description: 'A descriptive name for the webhook subscription.',
            jsonSchemaExamples: ['Production webhook'],
          }),
          url: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({
            description:
              'The URL that receives webhook requests. Cloud-hosted workspaces require an HTTPS URL.',
            jsonSchemaExamples: ['https://example.com/webhooks/outline'],
          }),
          secret: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'An optional secret used to sign webhook requests.',
              jsonSchemaExamples: ['ol_whs_1234567890abcdef'],
            }),
          ),
          events: Schema.Array(Schema.String).annotate({
            description:
              'Event names or namespaces that trigger the webhook. Use `*` to subscribe to all events.',
            jsonSchemaExamples: [['documents.create', 'documents.update']],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(WebhookSubscriptionSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
