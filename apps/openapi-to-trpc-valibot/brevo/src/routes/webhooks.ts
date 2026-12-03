import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetWebhookSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(
      v.object({
        type: v.optional(v.picklist(['marketing', 'transactional', 'inbound']), 'transactional'),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    )
    .output(v.object({ webhooks: v.array(GetWebhookSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(
      v.object({
        auth: v.optional(
          v.pipe(
            v.partial(
              v.object({
                token: v.pipe(
                  v.string(),
                  v.description('Webhook authentication token'),
                  v.metadata({ examples: ['test-auth-token1234'] }),
                ),
                type: v.pipe(
                  v.string(),
                  v.description('Type of authentication'),
                  v.metadata({ examples: ['bearer'] }),
                ),
              }),
            ),
            v.description('Add authentication on webhook url'),
          ),
        ),
        batched: v.optional(
          v.pipe(
            v.boolean(),
            v.description('To send batched webhooks'),
            v.metadata({ examples: [true] }),
          ),
        ),
        channel: v.pipe(
          v.optional(v.picklist(['email', 'sms']), 'email'),
          v.description('Channel of the webhook'),
          v.metadata({ examples: ['email'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the webhook'),
            v.metadata({ examples: ['Webhook triggered on unsubscription'] }),
          ),
        ),
        domain: v.optional(
          v.pipe(
            v.string(),
            v.description('Inbound domain of webhook, required in case of event type\n`inbound`'),
            v.metadata({ examples: ['example.com'] }),
          ),
        ),
        events: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.picklist([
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
                ]),
                v.metadata({ examples: ['unsubscribed'] }),
              ),
            ),
            v.description(
              'Events triggering the webhook. Required for transactional and\nmarketing types, optional for inbound type (defaults to\n`inboundEmailProcessed`). Possible values for **Transactional**\ntype webhook: `sent` OR `request`, `delivered`, `hardBounce`,\n`softBounce`, `blocked`, `spam`, `invalid`, `deferred`, `click`,\n`opened`, `uniqueOpened` and `unsubscribed`. Possible values for\n**Marketing** type webhook: `spam`, `opened`, `click`,\n`hardBounce`, `softBounce`, `unsubscribed`, `listAddition`,\n`delivered`, `contactUpdated` & `contactDeleted`. Possible values\nfor **Inbound** type webhook: `inboundEmailProcessed`.',
            ),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  key: v.pipe(
                    v.string(),
                    v.description('Header key name'),
                    v.metadata({ examples: ['cf-secret'] }),
                  ),
                  value: v.pipe(
                    v.string(),
                    v.description('Header value'),
                    v.metadata({ examples: ['test-header-value'] }),
                  ),
                }),
              ),
            ),
            v.description('Custom headers to be send with webhooks'),
          ),
        ),
        type: v.pipe(
          v.optional(v.picklist(['transactional', 'marketing', 'inbound']), 'transactional'),
          v.description('Type of the webhook'),
          v.metadata({ examples: ['marketing'] }),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('URL of the webhook'),
          v.metadata({ examples: ['http://requestb.in/173lyyx1'] }),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('ID of the object created'),
          v.metadata({ examples: [5] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksExport: t.procedure
    .input(
      v.union([
        v.object({
          days: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                "Number of days in the past including today (positive\ninteger). _Not compatible with 'startDate' and 'endDate'_",
              ),
              v.metadata({ examples: [7] }),
            ),
          ),
          email: v.optional(
            v.pipe(
              v.string(),
              v.description('Filter the history for a specific email'),
              v.metadata({ examples: ['example@brevo.com'] }),
            ),
          ),
          endDate: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Mandatory if startDate is used. Ending date of the report\n(YYYY-MM-DD). Must be greater than equal to startDate',
              ),
              v.metadata({ examples: ['2023-02-17'] }),
            ),
          ),
          event: v.pipe(
            v.picklist([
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
            ]),
            v.description('Filter the history for a specific event type'),
            v.metadata({ examples: ['request'] }),
          ),
          messageId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Filter the history for a specific message id. Applicable\nonly for transactional webhooks.',
              ),
              v.metadata({ examples: ['<23befbae-1505-47a8-bd27-e30ef739f32c@fr.sib>'] }),
            ),
          ),
          notifyURL: v.pipe(
            v.string(),
            v.description('Webhook URL to receive CSV file link'),
            v.metadata({ examples: ['https://brevo.com'] }),
          ),
          sort: v.optional(
            v.pipe(
              v.string(),
              v.description('Sorting order of records (asc or desc)'),
              v.metadata({ examples: ['desc'] }),
            ),
          ),
          startDate: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Mandatory if endDate is used. Starting date of the history\n(YYYY-MM-DD). Must be lower than equal to endDate',
              ),
              v.metadata({ examples: ['2023-02-13'] }),
            ),
          ),
          type: v.pipe(
            v.picklist(['transactional', 'marketing']),
            v.description('Filter the history based on webhook type'),
            v.metadata({ examples: ['transactional'] }),
          ),
          webhookId: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Filter the history for a specific webhook id'),
              v.metadata({ examples: [2345] }),
            ),
          ),
        }),
      ]),
    )
    .output(
      v.object({
        processId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Id of the process created'),
          v.metadata({ examples: [78] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookId: t.procedure
    .input(
      v.object({
        webhookId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(GetWebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksWebhookId: t.procedure
    .input(
      v.object({
        webhookId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        auth: v.optional(
          v.pipe(
            v.partial(
              v.object({
                token: v.pipe(
                  v.string(),
                  v.description('Webhook authentication token'),
                  v.metadata({ examples: ['test-auth-token1234'] }),
                ),
                type: v.pipe(
                  v.string(),
                  v.description('Type of authentication'),
                  v.metadata({ examples: ['bearer'] }),
                ),
              }),
            ),
            v.description('Add authentication on webhook url'),
          ),
        ),
        batched: v.optional(
          v.pipe(
            v.boolean(),
            v.description('To send batched webhooks'),
            v.metadata({ examples: [true] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the webhook'),
            v.metadata({ examples: ['Webhook triggered on contact hardbounce'] }),
          ),
        ),
        domain: v.optional(
          v.pipe(
            v.string(),
            v.description('Inbound domain of webhook, used in case of event type `inbound`'),
            v.metadata({ examples: ['example.com'] }),
          ),
        ),
        events: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.picklist([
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
                ]),
                v.metadata({ examples: ['hardBounce'] }),
              ),
            ),
            v.description(
              '- Events triggering the webhook. Possible values for\n**Transactional** type webhook: #### `sent` OR `request`,\n`delivered`, `hardBounce`, `softBounce`, `blocked`, `spam`,\n`invalid`, `deferred`, `click`, `opened`, `uniqueOpened` and\n`unsubscribed` - Possible values for **Marketing** type webhook:\n#### `spam`, `opened`, `click`, `hardBounce`, `softBounce`,\n`unsubscribed`, `listAddition` & `delivered` - Possible values\nfor **Inbound** type webhook: #### `inboundEmailProcessed`\n#### `reply`',
            ),
          ),
        ),
        headers: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  key: v.pipe(
                    v.string(),
                    v.description('Header key name'),
                    v.metadata({ examples: ['cf-secret'] }),
                  ),
                  value: v.pipe(
                    v.string(),
                    v.description('Header value'),
                    v.metadata({ examples: ['test-header-value'] }),
                  ),
                }),
              ),
            ),
            v.description('Custom headers to be send with webhooks'),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('URL of the webhook'),
            v.metadata({ examples: ['http://requestb.in/173lyyx1'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookId: t.procedure
    .input(
      v.object({
        webhookId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
