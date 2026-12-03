import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CreateWebhookRequestSchema,
  UrlSchema,
  WebhookEventTypeSchema,
  WebhookEventsSchema,
  WebhookV2BasicSchema,
  WebhookV2Schema,
  WebhooksSchema,
} from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure.output(Schema.toStandardSchemaV1(WebhooksSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWebhooks: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWebhookRequestSchema))
    .output(Schema.toStandardSchemaV1(WebhookV2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_id: Schema.String.check(Schema.isUUID()),
          url: Schema.optionalKey(
            UrlSchema.annotate({
              description:
                'A valid webhook URL to which to send event notifications. The supported protocol is `https`.',
            }),
          ),
          events: Schema.optionalKey(
            Schema.Array(WebhookEventTypeSchema).annotate({
              description: 'A list of event types to subscribe to.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookV2BasicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksWebhookIdRotateSigningSecret: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_id: Schema.String.check(Schema.isUUID()),
          expiration_period: Schema.String.check(
            Schema.isPattern(
              /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
            ),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed('P0D')))
            .annotate({
              description:
                'The expiration period for the signing secret in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601#Durations). If set, when you rotate the secret, it continues to be valid until the expiration period has passed. Otherwise, on rotation, the secret is invalidated immediately. The maximum value is 7 days.',
              jsonSchemaExamples: ['PT5H30M'],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookV2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookIdFailedEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_id: Schema.String.check(Schema.isUUID()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          created_before: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('the date-time at which the request is made'),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookEventsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
