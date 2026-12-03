import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WebhookEndpointSchema } from '../components'

const t = initTRPC.create()

export const webhookEndpointsRouter = t.router({
  postWebhookEndpointsWebhookEndpointIdDelete: t.procedure
    .input(v.object({ 'webhook-endpoint-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          webhook_endpoint: v.pipe(
            WebhookEndpointSchema,
            v.description(
              'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookEndpointsWebhookEndpointId: t.procedure
    .input(v.object({ 'webhook-endpoint-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          webhook_endpoint: v.pipe(
            WebhookEndpointSchema,
            v.description(
              'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookEndpointsWebhookEndpointId: t.procedure
    .input(v.object({ 'webhook-endpoint-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          webhook_endpoint: v.pipe(
            WebhookEndpointSchema,
            v.description(
              'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookEndpoints: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          list: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  webhook_endpoint: v.pipe(
                    WebhookEndpointSchema,
                    v.description('Resource object representing webhook_endpoint'),
                  ),
                }),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          next_offset: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhookEndpoints: t.procedure
    .output(
      v.pipe(
        v.object({
          webhook_endpoint: v.pipe(
            WebhookEndpointSchema,
            v.description(
              'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
