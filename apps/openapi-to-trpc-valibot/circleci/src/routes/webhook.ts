import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        'scope-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'scope-type': v.literal('project'),
        'is-enabled': v.optional(v.boolean()),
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
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhookWebhookId: t.procedure
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the webhook.'),
            v.metadata({ examples: ['my-webhook'] }),
          ),
        ),
        events: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.picklist(['workflow-completed', 'job-completed'])),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Events that will trigger the webhook.'),
            v.metadata({ examples: [['workflow-completed', 'job-completed']] }),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL to deliver the webhook to. Note: protocol must be included as well (only https is supported).',
            ),
            v.metadata({ examples: ['https://example.com/hooks/circleci'] }),
          ),
        ),
        'signing-secret': v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Secret used to build an HMAC hash of the payload and passed as a header in the webhook request.',
            ),
            v.metadata({ examples: ['super-secret-value'] }),
          ),
        ),
        'verify-tls': v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to enforce TLS certificate verification when delivering the webhook.',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        'is-enabled': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the webhook is enabled. Omit it to keep the current value.'),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhookWebhookId: t.procedure
    .input(
      v.object({
        webhook_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(WebhookDeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
