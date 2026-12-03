import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { WebhookEndpointSchema } from '../components'

const t = initTRPC.create()

export const webhookEndpointsRouter = t.router({
  postWebhookEndpointsWebhookEndpointIdDelete: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'webhook-endpoint-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_endpoint: WebhookEndpointSchema.annotate({
            description:
              'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookEndpointsWebhookEndpointId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'webhook-endpoint-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_endpoint: WebhookEndpointSchema.annotate({
            description:
              'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookEndpointsWebhookEndpointId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'webhook-endpoint-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_endpoint: WebhookEndpointSchema.annotate({
            description:
              'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookEndpoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          list: Schema.Array(
            Schema.Struct({
              webhook_endpoint: WebhookEndpointSchema.annotate({
                description: 'Resource object representing webhook_endpoint',
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null] }),
          next_offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              jsonSchemaExamples: [null],
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookEndpoints: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_endpoint: WebhookEndpointSchema.annotate({
            description:
              'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
