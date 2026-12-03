import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetWebhookSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(
      z.object({
        type: z
          .enum(['marketing', 'transactional', 'inbound'])
          .default('transactional')
          .exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(z.object({ webhooks: z.array(GetWebhookSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(
      z.object({
        auth: z
          .object({
            token: z
              .string()
              .meta({
                description: 'Webhook authentication token',
                examples: ['test-auth-token1234'],
              })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'Type of authentication', examples: ['bearer'] })
              .exactOptional(),
          })
          .meta({ description: 'Add authentication on webhook url' })
          .exactOptional(),
        batched: z
          .boolean()
          .meta({ description: 'To send batched webhooks', examples: [true] })
          .exactOptional(),
        channel: z
          .enum(['email', 'sms'])
          .default('email')
          .meta({ description: 'Channel of the webhook', examples: ['email'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Description of the webhook',
            examples: ['Webhook triggered on unsubscription'],
          })
          .exactOptional(),
        domain: z
          .string()
          .meta({
            description: 'Inbound domain of webhook, required in case of event type\n`inbound`',
            examples: ['example.com'],
          })
          .exactOptional(),
        events: z
          .array(
            z
              .enum([
                'sent',
                'hardBounce',
                'softBounce',
                'blocked',
                'spam',
                'delivered',
                'request',
                'click',
                'invalid',
                'deferred',
                'opened',
                'uniqueOpened',
                'unsubscribed',
                'listAddition',
                'contactUpdated',
                'contactDeleted',
                'inboundEmailProcessed',
                'reply',
              ])
              .meta({ examples: ['unsubscribed'] }),
          )
          .meta({
            description:
              'Events triggering the webhook. Required for transactional and\nmarketing types, optional for inbound type (defaults to\n`inboundEmailProcessed`). Possible values for **Transactional**\ntype webhook: `sent` OR `request`, `delivered`, `hardBounce`,\n`softBounce`, `blocked`, `spam`, `invalid`, `deferred`, `click`,\n`opened`, `uniqueOpened` and `unsubscribed`. Possible values for\n**Marketing** type webhook: `spam`, `opened`, `click`,\n`hardBounce`, `softBounce`, `unsubscribed`, `listAddition`,\n`delivered`, `contactUpdated` & `contactDeleted`. Possible values\nfor **Inbound** type webhook: `inboundEmailProcessed`.',
          })
          .exactOptional(),
        headers: z
          .array(
            z.object({
              key: z
                .string()
                .meta({ description: 'Header key name', examples: ['cf-secret'] })
                .exactOptional(),
              value: z
                .string()
                .meta({ description: 'Header value', examples: ['test-header-value'] })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Custom headers to be send with webhooks' })
          .exactOptional(),
        type: z
          .enum(['transactional', 'marketing', 'inbound'])
          .default('transactional')
          .meta({ description: 'Type of the webhook', examples: ['marketing'] })
          .exactOptional(),
        url: z
          .url()
          .meta({ description: 'URL of the webhook', examples: ['http://requestb.in/173lyyx1'] }),
      }),
    )
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the object created', examples: [5] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksExport: t.procedure
    .input(
      z.xor([
        z.object({
          days: z
            .int()
            .meta({
              description:
                "Number of days in the past including today (positive\ninteger). _Not compatible with 'startDate' and 'endDate'_",
              examples: [7],
            })
            .exactOptional(),
          email: z
            .string()
            .meta({
              description: 'Filter the history for a specific email',
              examples: ['example@brevo.com'],
            })
            .exactOptional(),
          endDate: z
            .string()
            .meta({
              description:
                'Mandatory if startDate is used. Ending date of the report\n(YYYY-MM-DD). Must be greater than equal to startDate',
              examples: ['2023-02-17'],
            })
            .exactOptional(),
          event: z
            .enum([
              'invalid_parameter',
              'missing_parameter',
              'hardBounce',
              'softBounce',
              'delivered',
              'spam',
              'request',
              'opened',
              'click',
              'invalid',
              'deferred',
              'blocked',
              'unsubscribed',
              'error',
              'uniqueOpened',
              'loadedByProxy',
              'allEvents',
            ])
            .meta({
              description: 'Filter the history for a specific event type',
              examples: ['request'],
            }),
          messageId: z
            .string()
            .meta({
              description:
                'Filter the history for a specific message id. Applicable\nonly for transactional webhooks.',
              examples: ['<23befbae-1505-47a8-bd27-e30ef739f32c@fr.sib>'],
            })
            .exactOptional(),
          notifyURL: z
            .string()
            .meta({
              description: 'Webhook URL to receive CSV file link',
              examples: ['https://brevo.com'],
            }),
          sort: z
            .string()
            .meta({ description: 'Sorting order of records (asc or desc)', examples: ['desc'] })
            .exactOptional(),
          startDate: z
            .string()
            .meta({
              description:
                'Mandatory if endDate is used. Starting date of the history\n(YYYY-MM-DD). Must be lower than equal to endDate',
              examples: ['2023-02-13'],
            })
            .exactOptional(),
          type: z
            .enum(['transactional', 'marketing'])
            .meta({
              description: 'Filter the history based on webhook type',
              examples: ['transactional'],
            }),
          webhookId: z
            .int()
            .meta({ description: 'Filter the history for a specific webhook id', examples: [2345] })
            .exactOptional(),
        }),
      ]),
    )
    .output(
      z.object({
        processId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Id of the process created', examples: [78] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhookId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(GetWebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhookId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        auth: z
          .object({
            token: z
              .string()
              .meta({
                description: 'Webhook authentication token',
                examples: ['test-auth-token1234'],
              })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'Type of authentication', examples: ['bearer'] })
              .exactOptional(),
          })
          .meta({ description: 'Add authentication on webhook url' })
          .exactOptional(),
        batched: z
          .boolean()
          .meta({ description: 'To send batched webhooks', examples: [true] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Description of the webhook',
            examples: ['Webhook triggered on contact hardbounce'],
          })
          .exactOptional(),
        domain: z
          .string()
          .meta({
            description: 'Inbound domain of webhook, used in case of event type `inbound`',
            examples: ['example.com'],
          })
          .exactOptional(),
        events: z
          .array(
            z
              .enum([
                'sent',
                'hardBounce',
                'softBounce',
                'blocked',
                'spam',
                'delivered',
                'request',
                'click',
                'invalid',
                'deferred',
                'opened',
                'uniqueOpened',
                'unsubscribed',
                'listAddition',
                'contactUpdated',
                'contactDeleted',
                'inboundEmailProcessed',
                'reply',
              ])
              .meta({ examples: ['hardBounce'] }),
          )
          .meta({
            description:
              '- Events triggering the webhook. Possible values for\n**Transactional** type webhook: #### `sent` OR `request`,\n`delivered`, `hardBounce`, `softBounce`, `blocked`, `spam`,\n`invalid`, `deferred`, `click`, `opened`, `uniqueOpened` and\n`unsubscribed` - Possible values for **Marketing** type webhook:\n#### `spam`, `opened`, `click`, `hardBounce`, `softBounce`,\n`unsubscribed`, `listAddition` & `delivered` - Possible values\nfor **Inbound** type webhook: #### `inboundEmailProcessed`\n#### `reply`',
          })
          .exactOptional(),
        headers: z
          .array(
            z.object({
              key: z
                .string()
                .meta({ description: 'Header key name', examples: ['cf-secret'] })
                .exactOptional(),
              value: z
                .string()
                .meta({ description: 'Header value', examples: ['test-header-value'] })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Custom headers to be send with webhooks' })
          .exactOptional(),
        url: z
          .url()
          .meta({ description: 'URL of the webhook', examples: ['http://requestb.in/173lyyx1'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhookId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
