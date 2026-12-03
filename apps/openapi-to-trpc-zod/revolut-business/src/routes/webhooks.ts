import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getWebhooks: t.procedure.output(WebhooksSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWebhooks: t.procedure
    .input(CreateWebhookRequestSchema)
    .output(WebhookV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookId: t.procedure
    .input(z.object({ webhook_id: z.uuid() }))
    .output(WebhookV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookId: t.procedure.input(z.object({ webhook_id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhook_id: z.uuid(),
        url: UrlSchema.meta({
          description:
            'A valid webhook URL to which to send event notifications. The supported protocol is `https`.',
        }).exactOptional(),
        events: z
          .array(WebhookEventTypeSchema)
          .meta({ description: 'A list of event types to subscribe to.' })
          .exactOptional(),
      }),
    )
    .output(WebhookV2BasicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksWebhookIdRotateSigningSecret: t.procedure
    .input(
      z.object({
        webhook_id: z.uuid(),
        expiration_period: z.iso
          .duration()
          .default('P0D')
          .meta({
            description:
              'The expiration period for the signing secret in [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601#Durations). If set, when you rotate the secret, it continues to be valid until the expiration period has passed. Otherwise, on rotation, the secret is invalidated immediately. The maximum value is 7 days.',
            examples: ['PT5H30M'],
          })
          .exactOptional(),
      }),
    )
    .output(WebhookV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookIdFailedEvents: t.procedure
    .input(
      z.object({
        webhook_id: z.uuid(),
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        created_before: z
          .string()
          .default('the date-time at which the request is made')
          .exactOptional(),
      }),
    )
    .output(WebhookEventsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
