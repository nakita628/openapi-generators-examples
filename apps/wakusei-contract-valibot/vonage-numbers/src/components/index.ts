import * as v from 'valibot'

export const AccountUnauthorizedSchema = v.partial(
  v.object({
    'error-code': v.pipe(
      v.string(),
      v.description('The status code of the response. `200` indicates a successful request.'),
      v.metadata({ examples: ['401'] }),
    ),
    'error-code-label': v.pipe(
      v.string(),
      v.description('The status code description'),
      v.metadata({ examples: ['authentication failed'] }),
    ),
  }),
)

export type AccountUnauthorizedSchema = v.InferOutput<typeof AccountUnauthorizedSchema>

export const CountrySchema = v.pipe(
  v.pipe(v.string(), v.codePoints(2)),
  v.description('The two character country code in ISO 3166-1 alpha-2 format'),
  v.metadata({ examples: ['GB'] }),
)

export type CountrySchema = v.InferOutput<typeof CountrySchema>

export const AvailablenumberSchema = v.partial(
  v.object({
    cost: v.pipe(
      v.string(),
      v.description('The monthly rental cost for this number, in Euros'),
      v.metadata({ examples: ['1.25'] }),
    ),
    country: CountrySchema,
    features: v.pipe(
      v.array(v.string()),
      v.description(
        'The capabilities of the number: `SMS` or `VOICE` or `SMS,VOICE` or `SMS,MMS` or `VOICE,MMS` or `SMS,MMS,VOICE`',
      ),
      v.metadata({ examples: [['VOICE', 'SMS', 'MMS']] }),
    ),
    msisdn: v.pipe(
      v.string(),
      v.description('An available inbound virtual number.'),
      v.metadata({ examples: ['447700900000'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of number: `landline`, `landline-toll-free` or `mobile-lvn`'),
      v.metadata({ examples: ['mobile-lvn'] }),
    ),
  }),
)

export type AvailablenumberSchema = v.InferOutput<typeof AvailablenumberSchema>

export const AvailableNumbersSchema = v.partial(
  v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total amount of numbers available in the pool.'),
      v.metadata({ examples: [1234] }),
    ),
    numbers: v.pipe(
      v.array(AvailablenumberSchema),
      v.description('A paginated array of available numbers and their details.'),
    ),
  }),
)

export type AvailableNumbersSchema = v.InferOutput<typeof AvailableNumbersSchema>

export const OwnednumberSchema = v.partial(
  v.object({
    country: CountrySchema,
    features: v.pipe(
      v.array(v.string()),
      v.description(
        'The capabilities of the number: `SMS` or `VOICE` or `SMS,VOICE` or `SMS,MMS` or `VOICE,MMS` or `SMS,MMS,VOICE`',
      ),
      v.metadata({ examples: [['VOICE', 'SMS', 'MMS']] }),
    ),
    messagesCallbackType: v.pipe(
      v.string(),
      v.description('The messages webhook type: always `app`'),
      v.metadata({ examples: ['app'] }),
    ),
    messagesCallbackValue: v.pipe(
      v.string(),
      v.description('An Application ID'),
      v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
    ),
    moHttpUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The URL of the webhook endpoint that handles inbound messages'),
      v.metadata({ examples: ['https://example.com/webhooks/inbound-sms'] }),
    ),
    msisdn: v.pipe(
      v.string(),
      v.description('An available inbound virtual number.'),
      v.metadata({ examples: ['447700900000'] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of number: `landline`, `landline-toll-free` or `mobile-lvn`'),
      v.metadata({ examples: ['mobile-lvn'] }),
    ),
    voiceCallbackType: v.pipe(
      v.string(),
      v.description('The voice webhook type: `sip`, `tel`, or `app`'),
      v.metadata({ examples: ['app'] }),
    ),
    voiceCallbackValue: v.pipe(
      v.string(),
      v.description('A SIP URI, telephone number or Application ID'),
      v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
    ),
  }),
)

export type OwnednumberSchema = v.InferOutput<typeof OwnednumberSchema>

export const InboundNumbersSchema = v.partial(
  v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total amount of numbers owned by the account'),
      v.metadata({ examples: [1] }),
    ),
    numbers: v.pipe(
      v.array(OwnednumberSchema),
      v.description('A paginated array of numbers and their details'),
    ),
  }),
)

export type InboundNumbersSchema = v.InferOutput<typeof InboundNumbersSchema>

export const NumberDetailsSchema = v.object({
  country: CountrySchema,
  msisdn: v.pipe(
    v.string(),
    v.description('An available inbound virtual number.'),
    v.metadata({ examples: ['447700900000'] }),
  ),
  target_api_key: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'If you’d like to perform an action on a subaccount, provide the `api_key` of that account here. If you’d like to perform an action on your own account, you do not need to provide this field.',
      ),
      v.metadata({ examples: ['1a2345b7'] }),
    ),
  ),
})

export type NumberDetailsSchema = v.InferOutput<typeof NumberDetailsSchema>

export const NumberDetailsUpdateSchema = v.object({
  app_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The Application that will handle inbound traffic to this number.'),
      v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789abc'] }),
    ),
  ),
  country: CountrySchema,
  messagesCallbackType: v.optional(
    v.pipe(
      v.literal('app'),
      v.description(
        '<strong>DEPRECATED</strong> - We recommend that you use `app_id` instead.\n\nSpecifies the Messages webhook type (always `app`) associated with this\nnumber and must be used with the `messagesCallbackValue` parameter.\n',
      ),
      v.metadata({ examples: ['app'], deprecated: true }),
    ),
  ),
  messagesCallbackValue: v.optional(
    v.pipe(
      v.string(),
      v.description(
        '<strong>DEPRECATED</strong> - We recommend that you use `app_id` instead.\n\nSpecifies the Application ID of your Messages application.\nIt must be used with the `messagesCallbackType` parameter.\n',
      ),
      v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'], deprecated: true }),
    ),
  ),
  moHttpUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "An URL-encoded URI to the webhook endpoint that handles inbound messages. Your webhook endpoint must be active before you make this request. Vonage makes a `GET` request to the endpoint and checks that it returns a `200 OK` response. Set this parameter's value to an empty string to remove the webhook.",
      ),
      v.metadata({ examples: ['https://example.com/webhooks/inbound-sms'] }),
    ),
  ),
  moSmppSysType: v.optional(
    v.pipe(
      v.string(),
      v.description('The associated system type for your SMPP client'),
      v.metadata({ examples: ['inbound'] }),
    ),
  ),
  msisdn: v.pipe(
    v.string(),
    v.description('An available inbound virtual number.'),
    v.metadata({ examples: ['447700900000'] }),
  ),
  voiceCallbackType: v.optional(
    v.pipe(
      v.picklist(['sip', 'tel', 'app']),
      v.description(
        'Specify whether inbound voice calls on your number are forwarded\nto a SIP or a telephone number.  This must be used with the\n`voiceCallbackValue` parameter. If set, `sip` or `tel` are\nprioritized over the Voice capability in your Application.\n\n*Note: The `app` value is deprecated and will be removed in future.*\n',
      ),
      v.metadata({ examples: ['tel'] }),
    ),
  ),
  voiceCallbackValue: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A SIP URI or telephone number. Must be used with the `voiceCallbackType` parameter.',
      ),
      v.metadata({ examples: ['447700900000'] }),
    ),
  ),
  voiceStatusCallback: v.optional(
    v.pipe(
      v.string(),
      v.description('A webhook URI for Vonage to send a request to when a call ends'),
      v.metadata({ examples: ['https://example.com/webhooks/status'] }),
    ),
  ),
})

export type NumberDetailsUpdateSchema = v.InferOutput<typeof NumberDetailsUpdateSchema>

export const ResponseSchema = v.partial(
  v.object({
    'error-code': v.pipe(
      v.string(),
      v.description('The status code of the response. `200` indicates a successful request.'),
      v.metadata({ examples: ['200'] }),
    ),
    'error-code-label': v.pipe(
      v.string(),
      v.description('The status code description'),
      v.metadata({ examples: ['success'] }),
    ),
  }),
)

export type ResponseSchema = v.InferOutput<typeof ResponseSchema>

export const Response420Schema = v.partial(
  v.object({
    'error-code': v.pipe(
      v.string(),
      v.description('The status code of the response. `200` indicates a successful request.'),
      v.metadata({ examples: ['420'] }),
    ),
    'error-code-label': v.pipe(
      v.string(),
      v.description(
        'More detail about what happened. For example you may need to request the number via the dashboard, or you may already own this number.',
      ),
      v.metadata({
        examples: [
          'Numbers from this country can be requested from the Dashboard (https://dashboard.nexmo.com/buy-numbers) as they require a valid local address to be provided before being purchased.',
        ],
      }),
    ),
  }),
)

export type Response420Schema = v.InferOutput<typeof Response420Schema>

export const UnauthorizedSchema = v.partial(
  v.object({
    'error-code': v.pipe(
      v.string(),
      v.description('The status code of the response. `200` indicates a successful request.'),
      v.metadata({ examples: ['401'] }),
    ),
    'error-code-label': v.pipe(
      v.string(),
      v.description('The status code description'),
      v.metadata({ examples: ['authentication failed'] }),
    ),
  }),
)

export type UnauthorizedSchema = v.InferOutput<typeof UnauthorizedSchema>
