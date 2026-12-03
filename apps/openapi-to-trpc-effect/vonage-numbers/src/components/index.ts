import { Schema } from 'effect'

export const AccountUnauthorizedSchema = Schema.Struct({
  'error-code': Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code of the response. `200` indicates a successful request.',
      jsonSchemaExamples: ['401'],
    }),
  ),
  'error-code-label': Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code description',
      jsonSchemaExamples: ['authentication failed'],
    }),
  ),
})

export type AccountUnauthorizedSchema = Schema.Schema.Type<typeof AccountUnauthorizedSchema>

export const CountrySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
).annotate({
  description: 'The two character country code in ISO 3166-1 alpha-2 format',
  jsonSchemaExamples: ['GB'],
})

export type CountrySchema = Schema.Schema.Type<typeof CountrySchema>

export const AvailablenumberSchema = Schema.Struct({
  cost: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The monthly rental cost for this number, in Euros',
      jsonSchemaExamples: ['1.25'],
    }),
  ),
  country: Schema.optionalKey(CountrySchema),
  features: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The capabilities of the number: `SMS` or `VOICE` or `SMS,VOICE` or `SMS,MMS` or `VOICE,MMS` or `SMS,MMS,VOICE`',
      jsonSchemaExamples: [['VOICE', 'SMS', 'MMS']],
    }),
  ),
  msisdn: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An available inbound virtual number.',
      jsonSchemaExamples: ['447700900000'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of number: `landline`, `landline-toll-free` or `mobile-lvn`',
      jsonSchemaExamples: ['mobile-lvn'],
    }),
  ),
})

export type AvailablenumberSchema = Schema.Schema.Type<typeof AvailablenumberSchema>

export const AvailableNumbersSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total amount of numbers available in the pool.',
      jsonSchemaExamples: [1234],
    }),
  ),
  numbers: Schema.optionalKey(
    Schema.Array(AvailablenumberSchema).annotate({
      description: 'A paginated array of available numbers and their details.',
    }),
  ),
})

export type AvailableNumbersSchema = Schema.Schema.Type<typeof AvailableNumbersSchema>

export const OwnednumberSchema = Schema.Struct({
  country: Schema.optionalKey(CountrySchema),
  features: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The capabilities of the number: `SMS` or `VOICE` or `SMS,VOICE` or `SMS,MMS` or `VOICE,MMS` or `SMS,MMS,VOICE`',
      jsonSchemaExamples: [['VOICE', 'SMS', 'MMS']],
    }),
  ),
  messagesCallbackType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The messages webhook type: always `app`',
      jsonSchemaExamples: ['app'],
    }),
  ),
  messagesCallbackValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An Application ID',
      jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
    }),
  ),
  moHttpUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL of the webhook endpoint that handles inbound messages',
      jsonSchemaExamples: ['https://example.com/webhooks/inbound-sms'],
    }),
  ),
  msisdn: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An available inbound virtual number.',
      jsonSchemaExamples: ['447700900000'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of number: `landline`, `landline-toll-free` or `mobile-lvn`',
      jsonSchemaExamples: ['mobile-lvn'],
    }),
  ),
  voiceCallbackType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The voice webhook type: `sip`, `tel`, or `app`',
      jsonSchemaExamples: ['app'],
    }),
  ),
  voiceCallbackValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A SIP URI, telephone number or Application ID',
      jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
    }),
  ),
})

export type OwnednumberSchema = Schema.Schema.Type<typeof OwnednumberSchema>

export const InboundNumbersSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total amount of numbers owned by the account',
      jsonSchemaExamples: [1],
    }),
  ),
  numbers: Schema.optionalKey(
    Schema.Array(OwnednumberSchema).annotate({
      description: 'A paginated array of numbers and their details',
    }),
  ),
})

export type InboundNumbersSchema = Schema.Schema.Type<typeof InboundNumbersSchema>

export const NumberDetailsSchema = Schema.Struct({
  country: CountrySchema,
  msisdn: Schema.String.annotate({
    description: 'An available inbound virtual number.',
    jsonSchemaExamples: ['447700900000'],
  }),
  target_api_key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If you’d like to perform an action on a subaccount, provide the `api_key` of that account here. If you’d like to perform an action on your own account, you do not need to provide this field.',
      jsonSchemaExamples: ['1a2345b7'],
    }),
  ),
})

export type NumberDetailsSchema = Schema.Schema.Type<typeof NumberDetailsSchema>

export const NumberDetailsUpdateSchema = Schema.Struct({
  app_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Application that will handle inbound traffic to this number.',
      jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789abc'],
    }),
  ),
  country: CountrySchema,
  messagesCallbackType: Schema.optionalKey(
    Schema.Literal('app').annotate({
      description:
        '<strong>DEPRECATED</strong> - We recommend that you use `app_id` instead.\n\nSpecifies the Messages webhook type (always `app`) associated with this\nnumber and must be used with the `messagesCallbackValue` parameter.\n',
      jsonSchemaExamples: ['app'],
      jsonSchemaDeprecated: true,
    }),
  ),
  messagesCallbackValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '<strong>DEPRECATED</strong> - We recommend that you use `app_id` instead.\n\nSpecifies the Application ID of your Messages application.\nIt must be used with the `messagesCallbackType` parameter.\n',
      jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
      jsonSchemaDeprecated: true,
    }),
  ),
  moHttpUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An URL-encoded URI to the webhook endpoint that handles inbound messages. Your webhook endpoint must be active before you make this request. Vonage makes a `GET` request to the endpoint and checks that it returns a `200 OK` response. Set this parameter's value to an empty string to remove the webhook.",
      jsonSchemaExamples: ['https://example.com/webhooks/inbound-sms'],
    }),
  ),
  moSmppSysType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The associated system type for your SMPP client',
      jsonSchemaExamples: ['inbound'],
    }),
  ),
  msisdn: Schema.String.annotate({
    description: 'An available inbound virtual number.',
    jsonSchemaExamples: ['447700900000'],
  }),
  voiceCallbackType: Schema.optionalKey(
    Schema.Literals(['sip', 'tel', 'app']).annotate({
      description:
        'Specify whether inbound voice calls on your number are forwarded\nto a SIP or a telephone number.  This must be used with the\n`voiceCallbackValue` parameter. If set, `sip` or `tel` are\nprioritized over the Voice capability in your Application.\n\n*Note: The `app` value is deprecated and will be removed in future.*\n',
      jsonSchemaExamples: ['tel'],
    }),
  ),
  voiceCallbackValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A SIP URI or telephone number. Must be used with the `voiceCallbackType` parameter.',
      jsonSchemaExamples: ['447700900000'],
    }),
  ),
  voiceStatusCallback: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A webhook URI for Vonage to send a request to when a call ends',
      jsonSchemaExamples: ['https://example.com/webhooks/status'],
    }),
  ),
})

export type NumberDetailsUpdateSchema = Schema.Schema.Type<typeof NumberDetailsUpdateSchema>

export const ResponseSchema = Schema.Struct({
  'error-code': Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code of the response. `200` indicates a successful request.',
      jsonSchemaExamples: ['200'],
    }),
  ),
  'error-code-label': Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code description',
      jsonSchemaExamples: ['success'],
    }),
  ),
})

export type ResponseSchema = Schema.Schema.Type<typeof ResponseSchema>

export const Response420Schema = Schema.Struct({
  'error-code': Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code of the response. `200` indicates a successful request.',
      jsonSchemaExamples: ['420'],
    }),
  ),
  'error-code-label': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'More detail about what happened. For example you may need to request the number via the dashboard, or you may already own this number.',
      jsonSchemaExamples: [
        'Numbers from this country can be requested from the Dashboard (https://dashboard.nexmo.com/buy-numbers) as they require a valid local address to be provided before being purchased.',
      ],
    }),
  ),
})

export type Response420Schema = Schema.Schema.Type<typeof Response420Schema>

export const UnauthorizedSchema = Schema.Struct({
  'error-code': Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code of the response. `200` indicates a successful request.',
      jsonSchemaExamples: ['401'],
    }),
  ),
  'error-code-label': Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code description',
      jsonSchemaExamples: ['authentication failed'],
    }),
  ),
})

export type UnauthorizedSchema = Schema.Schema.Type<typeof UnauthorizedSchema>
