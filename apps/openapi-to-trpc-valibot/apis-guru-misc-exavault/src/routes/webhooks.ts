import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          include: v.string(),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
          limit: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [100] })),
        }),
      ),
    )
    .output(WebhookCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(
      v.object({
        endpointUrl: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('The endpoint is where the webhook request will be sent.'),
          v.metadata({ examples: ['https://example.com/webhook'] }),
        ),
        resource: v.optional(
          v.pipe(
            v.string(),
            v.description('Resource identifier for the top folder this webhook is associated with'),
            v.metadata({ examples: ['/uploads-folder'] }),
          ),
        ),
        responseVersion: v.optional(
          v.pipe(
            v.picklist(['v1', 'v2']),
            v.description(
              'What version of webhook request should be sent to the endpoint URL when messages are sent',
            ),
            v.metadata({ examples: ['v2'] }),
          ),
        ),
        triggers: v.optional(WebhookTriggersSchema),
      }),
    )
    .output(WebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksRegenerateTokenId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(WebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksResendActivityId: t.procedure
    .input(v.object({ activityId: v.string() }))
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), include: v.optional(v.string()) }))
    .output(WebhookResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhooksId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        endpointUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('New endpoint URL to use for the webhook configuration'),
            v.metadata({ examples: ['https://example.com/new-endpoint'] }),
          ),
        ),
        resource: v.optional(
          v.pipe(
            v.string(),
            v.description('Resource identifier of the top folder watched by this webhook.'),
            v.metadata({ examples: ['/newfolder'] }),
          ),
        ),
        responseVersion: v.optional(
          v.pipe(
            v.picklist(['v2', 'v1']),
            v.description('Version of the webhooks message to send to the endpoint'),
            v.metadata({ examples: ['v1'] }),
          ),
        ),
        triggers: v.optional(WebhookTriggersSchema),
      }),
    )
    .output(WebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
