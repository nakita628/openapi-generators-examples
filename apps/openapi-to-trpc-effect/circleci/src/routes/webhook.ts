import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateWebhookRequestSchema,
  WebhookDeletedSchema,
  WebhookListSchema,
  WebhookSchema,
} from '../components'

const t = initTRPC.create()

export const webhookRouter = t.router({
  getWebhook: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'scope-id': Schema.String.check(Schema.isUUID()),
          'scope-type': Schema.Literal('project'),
          'is-enabled': Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhook: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWebhookRequestSchema))
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhookWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_id: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the webhook.',
              jsonSchemaExamples: ['my-webhook'],
            }),
          ),
          events: Schema.optionalKey(
            Schema.Array(Schema.Literals(['workflow-completed', 'job-completed']))
              .check(Schema.isUnique())
              .annotate({
                description: 'Events that will trigger the webhook.',
                jsonSchemaExamples: [['workflow-completed', 'job-completed']],
              }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
              jsonSchemaExamples: ['https://example.com/hooks/circleci'],
            }),
          ),
          'signing-secret': Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
              jsonSchemaExamples: ['super-secret-value'],
            }),
          ),
          'verify-tls': Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to enforce TLS certificate verification when delivering the webhook.',
              jsonSchemaExamples: [true],
            }),
          ),
          'is-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the webhook is enabled. Omit it to keep the current value.',
              jsonSchemaExamples: [false],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhookWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookDeletedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
