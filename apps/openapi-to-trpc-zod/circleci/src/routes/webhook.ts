import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateWebhookRequestSchema,
  WebhookDeletedSchema,
  WebhookListSchema,
  WebhookSchema,
} from '../components'

const t = initTRPC.create()

export const webhookRouter = t.router({
  getWebhook: t.procedure
    .input(
      z.object({
        'scope-id': z.uuid(),
        'scope-type': z.literal('project'),
        'is-enabled': z.boolean().exactOptional(),
      }),
    )
    .output(WebhookListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhook: t.procedure
    .input(CreateWebhookRequestSchema)
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookWebhookId: t.procedure
    .input(z.object({ webhook_id: z.uuid() }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhookWebhookId: t.procedure
    .input(
      z.object({
        webhook_id: z.uuid(),
        name: z
          .string()
          .meta({ description: 'Name of the webhook.', examples: ['my-webhook'] })
          .exactOptional(),
        events: z
          .array(z.enum(['workflow-completed', 'job-completed']))
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description: 'Events that will trigger the webhook.',
            examples: [['workflow-completed', 'job-completed']],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
            examples: ['https://example.com/hooks/circleci'],
          })
          .exactOptional(),
        'signing-secret': z
          .string()
          .meta({
            description:
              'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
            examples: ['super-secret-value'],
          })
          .exactOptional(),
        'verify-tls': z
          .boolean()
          .meta({
            description:
              'Whether to enforce TLS certificate verification when delivering the webhook.',
            examples: [true],
          })
          .exactOptional(),
        'is-enabled': z
          .boolean()
          .meta({
            description: 'Whether the webhook is enabled. Omit it to keep the current value.',
            examples: [false],
          })
          .exactOptional(),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhookWebhookId: t.procedure
    .input(z.object({ webhook_id: z.uuid() }))
    .output(WebhookDeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
