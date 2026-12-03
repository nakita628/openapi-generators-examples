import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EmptyResponseSchema,
  WebhookCollectionResponseSchema,
  WebhookResponseSchema,
  WebhookTriggersSchema,
} from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [100] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpointUrl: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
          ).annotate({
            description: 'The endpoint is where the webhook request will be sent.',
            jsonSchemaExamples: ['https://example.com/webhook'],
          }),
          resource: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Resource identifier for the top folder this webhook is associated with',
              jsonSchemaExamples: ['/uploads-folder'],
            }),
          ),
          responseVersion: Schema.optionalKey(
            Schema.Literals(['v1', 'v2']).annotate({
              description:
                'What version of webhook request should be sent to the endpoint URL when messages are sent',
              jsonSchemaExamples: ['v2'],
            }),
          ),
          triggers: Schema.optionalKey(WebhookTriggersSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksRegenerateTokenId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksResendActivityId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ activityId: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmptyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(EmptyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          endpointUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'New endpoint URL to use for the webhook configuration',
              jsonSchemaExamples: ['https://example.com/new-endpoint'],
            }),
          ),
          resource: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Resource identifier of the top folder watched by this webhook.',
              jsonSchemaExamples: ['/newfolder'],
            }),
          ),
          responseVersion: Schema.optionalKey(
            Schema.Literals(['v2', 'v1']).annotate({
              description: 'Version of the webhooks message to send to the endpoint',
              jsonSchemaExamples: ['v1'],
            }),
          ),
          triggers: Schema.optionalKey(WebhookTriggersSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
