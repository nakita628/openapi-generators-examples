import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  WebhookEndpointCreateInputSchema,
  WebhookEndpointSchema,
  WebhookEndpointsPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const webhookEndpointsRouter = t.router({
  getWebhookEndpoints: t.procedure
    .input(
      z.object({
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(WebhookEndpointsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookEndpoints: t.procedure
    .input(WebhookEndpointCreateInputSchema)
    .output(WebhookEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookEndpointsLagoId: t.procedure
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(WebhookEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhookEndpointsLagoId: t.procedure
    .input(
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        webhook_endpoint: z.object({
          webhook_url: z
            .string()
            .meta({
              description:
                'The URL of the webhook endpoint. It must be an HTTP or HTTPS URL with a host, and it must be unique within the organization.',
              examples: ['https://foo.bar'],
            })
            .exactOptional(),
          signature_algo: z
            .enum(['jwt', 'hmac', 'standard_webhooks'])
            .meta({
              description:
                "The algorithm used to sign the webhook payload. When the field is omitted, the current value is kept. `null` is refused.\n`standard_webhooks` is available to every organization. An unknown value returns a `422` error with `value_is_invalid` on `signature_algo`.\nSwitching to `standard_webhooks` creates the endpoint's signing key, or reuses the key it kept from an earlier switch.",
              examples: ['hmac'],
            })
            .exactOptional(),
          name: z
            .string()
            .nullable()
            .meta({
              description: 'The name of the webhook endpoint.',
              examples: ['EC2-production'],
            })
            .exactOptional(),
          event_types: z
            .array(z.string())
            .nullable()
            .meta({
              description:
                'The list of event types sent to this webhook endpoint. Pass `null` or `["*"]` to receive every event type. An empty array stops every delivery. Values are trimmed, lowercased and deduplicated, and an unsupported event type is rejected.',
              examples: [['invoice.voided', 'customer.created']],
            })
            .exactOptional(),
        }),
      }),
    )
    .output(WebhookEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhookEndpointsLagoId: t.procedure
    .input(
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    )
    .output(WebhookEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
