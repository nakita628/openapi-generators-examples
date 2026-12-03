import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WebhookSubscriptionSchema } from '../components'

const t = initTRPC.create()

export const webhookSubscriptionsUpdateRouter = t.router({
  postWebhookSubscriptionsUpdate: t.procedure
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the webhook subscription.' }),
        name: z
          .string()
          .max(255)
          .meta({
            description: 'A descriptive name for the webhook subscription.',
            examples: ['Production webhook'],
          }),
        url: z
          .url()
          .max(1024)
          .meta({
            description:
              'The URL that receives webhook requests. Cloud-hosted workspaces require an HTTPS URL.',
            examples: ['https://example.com/webhooks/outline'],
          }),
        secret: z
          .string()
          .nullable()
          .meta({
            description: 'An optional secret used to sign webhook requests.',
            examples: ['ol_whs_1234567890abcdef'],
          })
          .exactOptional(),
        events: z
          .array(z.string())
          .meta({
            description:
              'Event names or namespaces that trigger the webhook. Use `*` to subscribe to all events.',
            examples: [['documents.create', 'documents.update']],
          }),
      }),
    )
    .output(z.object({ data: WebhookSubscriptionSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
