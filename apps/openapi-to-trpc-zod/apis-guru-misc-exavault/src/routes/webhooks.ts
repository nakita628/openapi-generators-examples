import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        include: z.string().exactOptional(),
        offset: z.int().min(0).exactOptional(),
        limit: z
          .int()
          .meta({ examples: [100] })
          .exactOptional(),
      }),
    )
    .output(WebhookCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(
      z.object({
        endpointUrl: z
          .url()
          .meta({
            description: 'The endpoint is where the webhook request will be sent.',
            examples: ['https://example.com/webhook'],
          }),
        resource: z
          .string()
          .meta({
            description: 'Resource identifier for the top folder this webhook is associated with',
            examples: ['/uploads-folder'],
          })
          .exactOptional(),
        responseVersion: z
          .enum(['v1', 'v2'])
          .meta({
            description:
              'What version of webhook request should be sent to the endpoint URL when messages are sent',
            examples: ['v2'],
          })
          .exactOptional(),
        triggers: WebhookTriggersSchema.exactOptional(),
      }),
    )
    .output(WebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksRegenerateTokenId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(WebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksResendActivityId: t.procedure
    .input(z.object({ activityId: z.string() }))
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksId: t.procedure
    .input(z.object({ id: z.int(), include: z.string().exactOptional() }))
    .output(WebhookResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(EmptyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhooksId: t.procedure
    .input(
      z.object({
        id: z.int(),
        endpointUrl: z
          .url()
          .meta({
            description: 'New endpoint URL to use for the webhook configuration',
            examples: ['https://example.com/new-endpoint'],
          })
          .exactOptional(),
        resource: z
          .string()
          .meta({
            description: 'Resource identifier of the top folder watched by this webhook.',
            examples: ['/newfolder'],
          })
          .exactOptional(),
        responseVersion: z
          .enum(['v2', 'v1'])
          .meta({
            description: 'Version of the webhooks message to send to the endpoint',
            examples: ['v1'],
          })
          .exactOptional(),
        triggers: WebhookTriggersSchema.exactOptional(),
      }),
    )
    .output(WebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
