import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { GetWebhookSchema } from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['marketing', 'transactional', 'inbound']).pipe(
            Schema.withDecodingDefault(Effect.succeed('transactional')),
          ),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ webhooks: Schema.Array(GetWebhookSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auth: Schema.optionalKey(
            Schema.Struct({
              token: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Webhook authentication token',
                  jsonSchemaExamples: ['test-auth-token1234'],
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Type of authentication',
                  jsonSchemaExamples: ['bearer'],
                }),
              ),
            }).annotate({ description: 'Add authentication on webhook url' }),
          ),
          batched: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'To send batched webhooks',
              jsonSchemaExamples: [true],
            }),
          ),
          channel: Schema.Literals(['email', 'sms'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('email')))
            .annotate({ description: 'Channel of the webhook', jsonSchemaExamples: ['email'] }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the webhook',
              jsonSchemaExamples: ['Webhook triggered on unsubscription'],
            }),
          ),
          domain: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Inbound domain of webhook, required in case of event type\n`inbound`',
              jsonSchemaExamples: ['example.com'],
            }),
          ),
          events: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              ]).annotate({ jsonSchemaExamples: ['unsubscribed'] }),
            ).annotate({
              description:
                'Events triggering the webhook. Required for transactional and\nmarketing types, optional for inbound type (defaults to\n`inboundEmailProcessed`). Possible values for **Transactional**\ntype webhook: `sent` OR `request`, `delivered`, `hardBounce`,\n`softBounce`, `blocked`, `spam`, `invalid`, `deferred`, `click`,\n`opened`, `uniqueOpened` and `unsubscribed`. Possible values for\n**Marketing** type webhook: `spam`, `opened`, `click`,\n`hardBounce`, `softBounce`, `unsubscribed`, `listAddition`,\n`delivered`, `contactUpdated` & `contactDeleted`. Possible values\nfor **Inbound** type webhook: `inboundEmailProcessed`.',
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Header key name',
                    jsonSchemaExamples: ['cf-secret'],
                  }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Header value',
                    jsonSchemaExamples: ['test-header-value'],
                  }),
                ),
              }),
            ).annotate({ description: 'Custom headers to be send with webhooks' }),
          ),
          type: Schema.Literals(['transactional', 'marketing', 'inbound'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('transactional')))
            .annotate({ description: 'Type of the webhook', jsonSchemaExamples: ['marketing'] }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'URL of the webhook',
            jsonSchemaExamples: ['http://requestb.in/173lyyx1'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'ID of the object created', jsonSchemaExamples: [5] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            days: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  "Number of days in the past including today (positive\ninteger). _Not compatible with 'startDate' and 'endDate'_",
                jsonSchemaExamples: [7],
              }),
            ),
            email: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Filter the history for a specific email',
                jsonSchemaExamples: ['example@brevo.com'],
              }),
            ),
            endDate: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Mandatory if startDate is used. Ending date of the report\n(YYYY-MM-DD). Must be greater than equal to startDate',
                jsonSchemaExamples: ['2023-02-17'],
              }),
            ),
            event: Schema.Literals([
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
            ]).annotate({
              description: 'Filter the history for a specific event type',
              jsonSchemaExamples: ['request'],
            }),
            messageId: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Filter the history for a specific message id. Applicable\nonly for transactional webhooks.',
                jsonSchemaExamples: ['<23befbae-1505-47a8-bd27-e30ef739f32c@fr.sib>'],
              }),
            ),
            notifyURL: Schema.String.annotate({
              description: 'Webhook URL to receive CSV file link',
              jsonSchemaExamples: ['https://brevo.com'],
            }),
            sort: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Sorting order of records (asc or desc)',
                jsonSchemaExamples: ['desc'],
              }),
            ),
            startDate: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Mandatory if endDate is used. Starting date of the history\n(YYYY-MM-DD). Must be lower than equal to endDate',
                jsonSchemaExamples: ['2023-02-13'],
              }),
            ),
            type: Schema.Literals(['transactional', 'marketing']).annotate({
              description: 'Filter the history based on webhook type',
              jsonSchemaExamples: ['transactional'],
            }),
            webhookId: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Filter the history for a specific webhook id',
                jsonSchemaExamples: [2345],
              }),
            ),
          }),
        ]),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          processId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Id of the process created', jsonSchemaExamples: [78] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetWebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          auth: Schema.optionalKey(
            Schema.Struct({
              token: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Webhook authentication token',
                  jsonSchemaExamples: ['test-auth-token1234'],
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Type of authentication',
                  jsonSchemaExamples: ['bearer'],
                }),
              ),
            }).annotate({ description: 'Add authentication on webhook url' }),
          ),
          batched: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'To send batched webhooks',
              jsonSchemaExamples: [true],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the webhook',
              jsonSchemaExamples: ['Webhook triggered on contact hardbounce'],
            }),
          ),
          domain: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Inbound domain of webhook, used in case of event type `inbound`',
              jsonSchemaExamples: ['example.com'],
            }),
          ),
          events: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              ]).annotate({ jsonSchemaExamples: ['hardBounce'] }),
            ).annotate({
              description:
                '- Events triggering the webhook. Possible values for\n**Transactional** type webhook: #### `sent` OR `request`,\n`delivered`, `hardBounce`, `softBounce`, `blocked`, `spam`,\n`invalid`, `deferred`, `click`, `opened`, `uniqueOpened` and\n`unsubscribed` - Possible values for **Marketing** type webhook:\n#### `spam`, `opened`, `click`, `hardBounce`, `softBounce`,\n`unsubscribed`, `listAddition` & `delivered` - Possible values\nfor **Inbound** type webhook: #### `inboundEmailProcessed`\n#### `reply`',
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Header key name',
                    jsonSchemaExamples: ['cf-secret'],
                  }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Header value',
                    jsonSchemaExamples: ['test-header-value'],
                  }),
                ),
              }),
            ).annotate({ description: 'Custom headers to be send with webhooks' }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'URL of the webhook',
              jsonSchemaExamples: ['http://requestb.in/173lyyx1'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
