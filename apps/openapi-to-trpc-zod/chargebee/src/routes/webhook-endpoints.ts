import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WebhookEndpointSchema } from '../components'

const t = initTRPC.create()

export const webhookEndpointsRouter = t.router({
  postWebhookEndpointsWebhookEndpointIdDelete: t.procedure
    .input(z.object({ 'webhook-endpoint-id': z.string() }))
    .output(
      z
        .object({
          webhook_endpoint: WebhookEndpointSchema.meta({
            description:
              'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookEndpointsWebhookEndpointId: t.procedure
    .input(z.object({ 'webhook-endpoint-id': z.string() }))
    .output(
      z
        .object({
          webhook_endpoint: WebhookEndpointSchema.meta({
            description:
              'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookEndpointsWebhookEndpointId: t.procedure
    .input(z.object({ 'webhook-endpoint-id': z.string() }))
    .output(
      z
        .object({
          webhook_endpoint: WebhookEndpointSchema.meta({
            description:
              'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookEndpoints: t.procedure
    .input(
      z.object({
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  webhook_endpoint: WebhookEndpointSchema.meta({
                    description: 'Resource object representing webhook_endpoint',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookEndpoints: t.procedure
    .output(
      z
        .object({
          webhook_endpoint: WebhookEndpointSchema.meta({
            description:
              'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
