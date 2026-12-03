import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  WebhookEndpointCreateInputSchema,
  WebhookEndpointSchema,
  WebhookEndpointsPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const webhookEndpointsRouter = t.router({
  getWebhookEndpoints: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
        }),
      ),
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
      v.object({
        lago_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
      }),
    )
    .output(WebhookEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhookEndpointsLagoId: t.procedure
    .input(
      v.object({
        lago_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        webhook_endpoint: v.partial(
          v.object({
            webhook_url: v.pipe(
              v.string(),
              v.description(
                'The URL of the webhook endpoint. It must be an HTTP or HTTPS URL with a host, and it must be unique within the organization.',
              ),
              v.metadata({ examples: ['https://foo.bar'] }),
            ),
            signature_algo: v.pipe(
              v.picklist(['jwt', 'hmac', 'standard_webhooks']),
              v.description(
                "The algorithm used to sign the webhook payload. When the field is omitted, the current value is kept. `null` is refused.\n`standard_webhooks` is available to every organization. An unknown value returns a `422` error with `value_is_invalid` on `signature_algo`.\nSwitching to `standard_webhooks` creates the endpoint's signing key, or reuses the key it kept from an earlier switch.",
              ),
              v.metadata({ examples: ['hmac'] }),
            ),
            name: v.pipe(
              v.nullable(v.string()),
              v.description('The name of the webhook endpoint.'),
              v.metadata({ examples: ['EC2-production'] }),
            ),
            event_types: v.pipe(
              v.nullable(v.array(v.string())),
              v.description(
                'The list of event types sent to this webhook endpoint. Pass `null` or `["*"]` to receive every event type. An empty array stops every delivery. Values are trimmed, lowercased and deduplicated, and an unsupported event type is rejected.',
              ),
              v.metadata({ examples: [['invoice.voided', 'customer.created']] }),
            ),
          }),
        ),
      }),
    )
    .output(WebhookEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhookEndpointsLagoId: t.procedure
    .input(
      v.object({
        lago_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
      }),
    )
    .output(WebhookEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
