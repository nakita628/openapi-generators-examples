import * as z from 'zod'

export const AccountIdSchema = z
  .string()
  .meta({
    description:
      'The account ID (API key) you wish to search for. This can differ from the API key in the authorization header because some accounts can request reports for other accounts, e.g. a primary account owner wants to create a report for one of its subaccounts.',
    examples: ['abcdef01'],
  })

export type AccountIdSchema = z.infer<typeof AccountIdSchema>

export const CallbackUrlSchema = z
  .url()
  .meta({
    description:
      'URL to send a callback upon completion of the report. This POST callback contains the same information as the response to [Get status of report](/api/reports#get-report).',
    examples: ['https://requestb.in/12345'],
  })

export type CallbackUrlSchema = z.infer<typeof CallbackUrlSchema>

export const DateEndSchema = z.iso
  .date()
  .meta({
    description:
      'ISO-8601 extended time zone offset or ISO-8601 UTC zone offset formatted date (format `yyyy-mm-ddThh:mm:ss[.sss]±hh:mm` or `yyyy-mm-ddThh:mm:ss[.sss]Z`) for when report should end.  It is exclusive, i.e. the provided value is strictly greater than the value in the field `date_received` in the CDR. <br>If unspecified, defaults to the current time.\n',
    examples: ['2018-01-01T00:00:00+00:00'],
  })

export type DateEndSchema = z.infer<typeof DateEndSchema>

export const DateStartSchema = z.iso
  .date()
  .meta({
    description:
      'ISO-8601 extended time zone offset or ISO-8601 UTC zone offset formatted date (format `yyyy-mm-ddThh:mm:ss[.sss]±hh:mm` or `yyyy-mm-ddThh:mm:ss[.sss]Z`) for when reports  should begin. It filters on the time the API call was received by Vonage and corresponds to the field `date_received` (`date_start` for Voice) in the report file. It is inclusive, i.e. the provided value is less than or equal to the value in the field `date_received` (`date_start` for Voice) in the CDR.<br>If unspecified, defaults  to seven days ago.\n',
    examples: ['2017-12-01T00:00:00+00:00'],
  })

export type DateStartSchema = z.infer<typeof DateStartSchema>

export const IncludeSubaccountsSchema = z
  .union([z.literal(true), z.literal(false)])
  .default(false)
  .meta({ description: 'Whether to include subaccounts or not.', examples: ['false'] })

export type IncludeSubaccountsSchema = z.infer<typeof IncludeSubaccountsSchema>

export const ProductSchema = z
  .enum([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ])
  .meta({ description: 'Which product you wish to generate a report for.', examples: ['SMS'] })

export type ProductSchema = z.infer<typeof ProductSchema>

export const ReportRequestSchema = z.object({
  account_id: AccountIdSchema,
  callback_url: CallbackUrlSchema.exactOptional(),
  date_end: DateEndSchema.exactOptional(),
  date_start: DateStartSchema.exactOptional(),
  include_subaccounts: IncludeSubaccountsSchema.exactOptional(),
  product: ProductSchema,
})

export type ReportRequestSchema = z.infer<typeof ReportRequestSchema>

export const DirectionSchema = z
  .enum(['inbound', 'outbound'])
  .meta({
    description:
      'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
    examples: ['outbound'],
  })

export type DirectionSchema = z.infer<typeof DirectionSchema>

export const FromSchema = z
  .string()
  .meta({ description: 'Request from this number.', examples: ['441234567890'] })

export type FromSchema = z.infer<typeof FromSchema>

export const ProductAsrSchema = z
  .enum([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ])
  .meta({ description: 'Which product you wish to generate a report for.', examples: ['ASR'] })

export type ProductAsrSchema = z.infer<typeof ProductAsrSchema>

export const AsrStatusSchema = z
  .enum(['ok', 'error'])
  .meta({ description: 'Search only for ASR with corresponding status.', examples: ['ok'] })

export type AsrStatusSchema = z.infer<typeof AsrStatusSchema>

export const ToSchema = z
  .string()
  .meta({ description: 'Request to this number.', examples: ['441234567890'] })

export type ToSchema = z.infer<typeof ToSchema>

export const AsrFieldsSchema = z
  .object({
    direction: DirectionSchema.exactOptional(),
    from: FromSchema.exactOptional(),
    product: ProductAsrSchema.exactOptional(),
    status: AsrStatusSchema.exactOptional(),
    to: ToSchema.exactOptional(),
  })
  .meta({ description: 'ASR' })

export type AsrFieldsSchema = z.infer<typeof AsrFieldsSchema>

export const ASRSchema = z
  .intersection(ReportRequestSchema, AsrFieldsSchema)
  .meta({ description: 'ASR' })

export type ASRSchema = z.infer<typeof ASRSchema>

export const ConversationIdSchema = z
  .string()
  .meta({
    description:
      'Search only for events sent to this particular Conversation. This should include the "CON-" prefix.',
    examples: ['CON-abc123'],
  })

export type ConversationIdSchema = z.infer<typeof ConversationIdSchema>

export const ProductConversationsSchema = z
  .enum([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ])
  .meta({
    description: 'Which product you wish to generate a report for.',
    examples: ['CONVERSATIONS'],
  })

export type ProductConversationsSchema = z.infer<typeof ProductConversationsSchema>

export const StatusSchema = z
  .string()
  .meta({
    description: 'Search only for conversation events with the specified event status.',
    examples: ['0'],
  })

export type StatusSchema = z.infer<typeof StatusSchema>

export const ConversationsFieldsSchema = z
  .object({
    conversation_id: ConversationIdSchema.exactOptional(),
    product: ProductConversationsSchema.exactOptional(),
    status: StatusSchema.exactOptional(),
  })
  .meta({ description: 'Conversations' })

export type ConversationsFieldsSchema = z.infer<typeof ConversationsFieldsSchema>

export const CONVERSATIONSSchema = z
  .intersection(ReportRequestSchema, ConversationsFieldsSchema)
  .meta({ description: 'Conversations' })

export type CONVERSATIONSSchema = z.infer<typeof CONVERSATIONSSchema>

export const CallConversationIdSchema = z
  .string()
  .meta({
    description:
      'Search only for In App Voive calls attached to this particular Conversation. This should include the "CON-" prefix.',
    examples: ['CON-abc123'],
  })

export type CallConversationIdSchema = z.infer<typeof CallConversationIdSchema>

export const ProductInAppVoiceSchema = z
  .enum([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ])
  .meta({
    description: 'Which product you wish to generate a report for.',
    examples: ['IN-APP-VOICE'],
  })

export type ProductInAppVoiceSchema = z.infer<typeof ProductInAppVoiceSchema>

export const InAppVoiceFieldsSchema = z
  .object({
    conversation_id: CallConversationIdSchema.exactOptional(),
    product: ProductInAppVoiceSchema.exactOptional(),
  })
  .meta({ description: 'In App Voice' })

export type InAppVoiceFieldsSchema = z.infer<typeof InAppVoiceFieldsSchema>

export const INAPPVOICESchema = z
  .intersection(ReportRequestSchema, InAppVoiceFieldsSchema)
  .meta({ description: 'In App Voice' })

export type INAPPVOICESchema = z.infer<typeof INAPPVOICESchema>

export const IdSchema = z
  .string()
  .meta({
    description: 'Search only messages with the specified uuid.',
    examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
  })

export type IdSchema = z.infer<typeof IdSchema>

export const IncludeMessageSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Include the text of messages in the report.', examples: ['true'] })

export type IncludeMessageSchema = z.infer<typeof IncludeMessageSchema>

export const ProductMessagesSchema = z
  .enum([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ])
  .meta({ description: 'Which product you wish to generate a report for.', examples: ['MESSAGES'] })

export type ProductMessagesSchema = z.infer<typeof ProductMessagesSchema>

export const MessagesFieldsSchema = z
  .looseObject({
    direction: DirectionSchema,
    from: FromSchema.exactOptional(),
    id: IdSchema.exactOptional(),
    include_message: IncludeMessageSchema.exactOptional(),
    product: ProductMessagesSchema,
    to: ToSchema.exactOptional(),
  })
  .refine((val) => ['account_id'].every((key) => key in val))
  .meta({ description: 'Messages' })

export type MessagesFieldsSchema = z.infer<typeof MessagesFieldsSchema>

export const MESSAGESSchema = z
  .intersection(ReportRequestSchema, MessagesFieldsSchema)
  .meta({ description: 'Messages' })

export type MESSAGESSchema = z.infer<typeof MESSAGESSchema>

export const NetworkSchema = z
  .string()
  .meta({ description: 'Network used to send the request.', examples: ['23415'] })

export type NetworkSchema = z.infer<typeof NetworkSchema>

export const NumberSchema = z
  .string()
  .meta({ description: 'Search only request for the target number.', examples: ['441234567890'] })

export type NumberSchema = z.infer<typeof NumberSchema>

export const ProductNiSchema = z
  .enum([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ])
  .meta({
    description: 'Which product you wish to generate a report for.',
    examples: ['NUMBER-INSIGHT'],
  })

export type ProductNiSchema = z.infer<typeof ProductNiSchema>

export const NumberInsightFieldsSchema = z
  .object({
    network: NetworkSchema.exactOptional(),
    number: NumberSchema.exactOptional(),
    product: ProductNiSchema.exactOptional(),
  })
  .meta({ description: 'Number Insight' })

export type NumberInsightFieldsSchema = z.infer<typeof NumberInsightFieldsSchema>

export const NUMBERINSIGHTSchema = z
  .intersection(ReportRequestSchema, NumberInsightFieldsSchema)
  .meta({ description: 'Number Insight' })

export type NUMBERINSIGHTSchema = z.infer<typeof NUMBERINSIGHTSchema>

export const AccountRefSchema = z
  .string()
  .length(40)
  .meta({ description: 'Search for messages with this `account_ref`.' })

export type AccountRefSchema = z.infer<typeof AccountRefSchema>

export const ClientRefSchema = z
  .string()
  .length(40)
  .meta({ description: 'Search for messages with this `client_ref`.' })

export type ClientRefSchema = z.infer<typeof ClientRefSchema>

export const ProductSmsSchema = z
  .enum([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ])
  .meta({ description: 'Which product you wish to generate a report for.', examples: ['SMS'] })

export type ProductSmsSchema = z.infer<typeof ProductSmsSchema>

export const ShowConcatenatedSchema = z
  .boolean()
  .default(false)
  .meta({
    description: 'Indicates whether the SMS was split up into multiple parts (due to its length).',
    examples: ['false'],
  })

export type ShowConcatenatedSchema = z.infer<typeof ShowConcatenatedSchema>

export const SmsStatusSchema = z
  .enum(['delivered', 'expired', 'failed', 'rejected', 'accepted', 'buffered', 'unknown'])
  .meta({
    description: 'Search only for sms with the corresponding status.',
    examples: ['delivered'],
  })

export type SmsStatusSchema = z.infer<typeof SmsStatusSchema>

export const SmsFieldsSchema = z
  .looseObject({
    account_ref: AccountRefSchema.exactOptional(),
    client_ref: ClientRefSchema.exactOptional(),
    direction: DirectionSchema,
    from: FromSchema.exactOptional(),
    include_message: IncludeMessageSchema.exactOptional(),
    network: NetworkSchema.exactOptional(),
    product: ProductSmsSchema,
    show_concatenated: ShowConcatenatedSchema.exactOptional(),
    status: SmsStatusSchema.exactOptional(),
    to: ToSchema.exactOptional(),
  })
  .refine((val) => ['account_id'].every((key) => key in val))
  .meta({ description: 'SMS' })

export type SmsFieldsSchema = z.infer<typeof SmsFieldsSchema>

export const SMSSchema = z
  .intersection(ReportRequestSchema, SmsFieldsSchema)
  .meta({ description: 'SMS' })

export type SMSSchema = z.infer<typeof SMSSchema>

export const ProductVerifySchema = z
  .enum([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ])
  .meta({
    description: 'Which product you wish to generate a report for.',
    examples: ['VERIFY-API'],
  })

export type ProductVerifySchema = z.infer<typeof ProductVerifySchema>

export const VerifyApiFieldsSchema = z
  .object({
    network: NetworkSchema.exactOptional(),
    product: ProductVerifySchema.exactOptional(),
    to: ToSchema.exactOptional(),
  })
  .meta({ description: 'Verify' })

export type VerifyApiFieldsSchema = z.infer<typeof VerifyApiFieldsSchema>

export const VERIFYAPISchema = z
  .intersection(ReportRequestSchema, VerifyApiFieldsSchema)
  .meta({ description: 'Verify' })

export type VERIFYAPISchema = z.infer<typeof VERIFYAPISchema>

export const ProductVoiceSchema = z
  .enum([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ])
  .meta({
    description: 'Which product you wish to generate a report for.',
    examples: ['VOICE-CALL'],
  })

export type ProductVoiceSchema = z.infer<typeof ProductVoiceSchema>

export const VoiceStatusSchema = z
  .enum(['answered', 'machine', 'error', 'failed'])
  .meta({
    description: 'Search only for voice call with the corresponding status.',
    examples: ['started'],
  })

export type VoiceStatusSchema = z.infer<typeof VoiceStatusSchema>

export const VoiceCallFieldsSchema = z
  .object({
    direction: DirectionSchema.exactOptional(),
    from: FromSchema.exactOptional(),
    network: NetworkSchema.exactOptional(),
    product: ProductVoiceSchema.exactOptional(),
    status: VoiceStatusSchema.exactOptional(),
    to: ToSchema.exactOptional(),
  })
  .meta({ description: 'Voice Call' })

export type VoiceCallFieldsSchema = z.infer<typeof VoiceCallFieldsSchema>

export const VOICECALLSchema = z
  .intersection(ReportRequestSchema, VoiceCallFieldsSchema)
  .meta({ description: 'Voice Call' })

export type VOICECALLSchema = z.infer<typeof VOICECALLSchema>

export const ProductWebsocketSchema = z
  .enum([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ])
  .meta({
    description: 'Which product you wish to generate a report for.',
    examples: ['WEBSOCKET-CALL'],
  })

export type ProductWebsocketSchema = z.infer<typeof ProductWebsocketSchema>

export const WebsocketStatusSchema = z
  .string()
  .meta({
    description: 'Search only for WebSocket call with corresponding status.',
    examples: [200],
  })

export type WebsocketStatusSchema = z.infer<typeof WebsocketStatusSchema>

export const WebsocketCallFieldsSchema = z
  .object({
    product: ProductWebsocketSchema.exactOptional(),
    status: WebsocketStatusSchema.exactOptional(),
  })
  .meta({ description: 'WebSocket Call' })

export type WebsocketCallFieldsSchema = z.infer<typeof WebsocketCallFieldsSchema>

export const WEBSOCKETCALLSchema = z
  .intersection(ReportRequestSchema, WebsocketCallFieldsSchema)
  .meta({ description: 'WebSocket Call' })

export type WEBSOCKETCALLSchema = z.infer<typeof WEBSOCKETCALLSchema>

export const LinksSchema = z.object({
  download_report: z
    .object({
      href: z
        .url()
        .meta({
          description: 'URL pointing to the generated report.',
          examples: ['https://api.nexmo.com/v3/media/aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
        })
        .exactOptional(),
    })
    .exactOptional(),
  self: z
    .object({
      href: z
        .url()
        .meta({
          description: 'URI of this document.',
          examples: ['https://api.nexmo.com/v2/reports/aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type LinksSchema = z.infer<typeof LinksSchema>

export const LinksCreateReportSchema = z.object({
  self: z
    .object({
      href: z
        .url()
        .meta({
          description: 'URI of this document.',
          examples: ['https://api.nexmo.com/v2/reports/aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type LinksCreateReportSchema = z.infer<typeof LinksCreateReportSchema>

export const ApplicationIdSchema = z
  .string()
  .meta({ description: 'Search only for requests attached to a particular Application ID.' })

export type ApplicationIdSchema = z.infer<typeof ApplicationIdSchema>

export const ReceiveTimeSchema = z.iso
  .date()
  .meta({
    description: 'Time at which the report request was received by the service.',
    examples: ['2019-06-28T15:30:00+0000'],
  })

export type ReceiveTimeSchema = z.infer<typeof ReceiveTimeSchema>

export const RequestIdSchema = z
  .string()
  .meta({ description: 'UUID of the request.', examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] })

export type RequestIdSchema = z.infer<typeof RequestIdSchema>

export const RequestStatusCreateReportSchema = z
  .enum(['PENDING', 'PROCESSING', 'SUCCESS', 'ABORTED', 'FAILED', 'TRUNCATED'])
  .meta({ description: 'Status of the request.', examples: ['PENDING'] })

export type RequestStatusCreateReportSchema = z.infer<typeof RequestStatusCreateReportSchema>

export const StartTimeSchema = z.iso
  .date()
  .meta({
    description: 'Time at which the report processing of the report has started.',
    examples: ['2019-06-28T15:30:00+0000'],
  })

export type StartTimeSchema = z.infer<typeof StartTimeSchema>

export const ReportResponseCreateReportSchema = z.object({
  _links: LinksCreateReportSchema.exactOptional(),
  account_id: AccountIdSchema.exactOptional(),
  callback_url: CallbackUrlSchema.exactOptional(),
  date_end: DateEndSchema.exactOptional(),
  date_start: DateStartSchema.exactOptional(),
  include_subaccounts: IncludeSubaccountsSchema.exactOptional(),
  product: ProductSchema.exactOptional(),
  receive_time: ReceiveTimeSchema.exactOptional(),
  request_id: RequestIdSchema.exactOptional(),
  request_status: RequestStatusCreateReportSchema.exactOptional(),
  start_time: StartTimeSchema.exactOptional(),
})

export type ReportResponseCreateReportSchema = z.infer<typeof ReportResponseCreateReportSchema>

export const AsrResponseCreateReportSchema = z
  .intersection(ReportResponseCreateReportSchema, AsrFieldsSchema)
  .meta({ description: 'ASR' })

export type AsrResponseCreateReportSchema = z.infer<typeof AsrResponseCreateReportSchema>

export const ItemsCountSchema = z
  .int()
  .meta({
    description: 'The number of rows in the resulting file (when report has been completed).',
  })

export type ItemsCountSchema = z.infer<typeof ItemsCountSchema>

export const RequestStatusSchema = z
  .enum(['PENDING', 'PROCESSING', 'SUCCESS', 'ABORTED', 'FAILED', 'TRUNCATED'])
  .meta({ description: 'Status of the request.', examples: ['SUCCESS'] })

export type RequestStatusSchema = z.infer<typeof RequestStatusSchema>

export const ReportResponseSchema = z.object({
  _links: LinksSchema.exactOptional(),
  account_id: AccountIdSchema.exactOptional(),
  callback_url: CallbackUrlSchema.exactOptional(),
  date_end: DateEndSchema.exactOptional(),
  date_start: DateStartSchema.exactOptional(),
  include_subaccounts: IncludeSubaccountsSchema.exactOptional(),
  items_count: ItemsCountSchema.exactOptional(),
  product: ProductSchema.exactOptional(),
  receive_time: ReceiveTimeSchema.exactOptional(),
  request_id: RequestIdSchema.exactOptional(),
  request_status: RequestStatusSchema.exactOptional(),
  start_time: StartTimeSchema.exactOptional(),
})

export type ReportResponseSchema = z.infer<typeof ReportResponseSchema>

export const AsrResponseGetReportSchema = z
  .intersection(ReportResponseSchema, AsrFieldsSchema)
  .meta({ description: 'ASR' })

export type AsrResponseGetReportSchema = z.infer<typeof AsrResponseGetReportSchema>

export const AsrStatusDescriptionSchema = z
  .string()
  .meta({ description: 'ASR error message.', examples: [''] })

export type AsrStatusDescriptionSchema = z.infer<typeof AsrStatusDescriptionSchema>

export const CallEndDateSchema = z.iso
  .date()
  .meta({ description: 'Date of the end of the call.', examples: ['2019-06-28T15:30:00+0000'] })

export type CallEndDateSchema = z.infer<typeof CallEndDateSchema>

export const CallStartDateSchema = z.iso
  .date()
  .meta({ description: 'Date of the start of the call.', examples: ['2019-06-28T15:30:00+0000'] })

export type CallStartDateSchema = z.infer<typeof CallStartDateSchema>

export const CdrIdSchema = z
  .string()
  .meta({
    description: 'Id of the related CDR.',
    examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
  })

export type CdrIdSchema = z.infer<typeof CdrIdSchema>

export const ConcatenatedSchema = z
  .boolean()
  .default(false)
  .meta({
    description: 'Whether the SMS was split up into multiple parts (due to its length).',
    examples: ['true'],
  })

export type ConcatenatedSchema = z.infer<typeof ConcatenatedSchema>

export const ConversationUserIdSchema = z
  .string()
  .meta({
    description: 'User id in the conversation.',
    examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
  })

export type ConversationUserIdSchema = z.infer<typeof ConversationUserIdSchema>

export const ConversationsResponseCreateReportSchema = z
  .intersection(ReportResponseCreateReportSchema, ConversationsFieldsSchema)
  .meta({ description: 'Conversations' })

export type ConversationsResponseCreateReportSchema = z.infer<
  typeof ConversationsResponseCreateReportSchema
>

export const ConversationsResponseGetReportSchema = z
  .intersection(ReportResponseSchema, ConversationsFieldsSchema)
  .meta({ description: 'Conversations' })

export type ConversationsResponseGetReportSchema = z.infer<
  typeof ConversationsResponseGetReportSchema
>

export const CountrySchema = z
  .string()
  .meta({ description: 'Country where the request was sent.', examples: ['FR'] })

export type CountrySchema = z.infer<typeof CountrySchema>

export const CountryNameSchema = z
  .string()
  .meta({ description: 'Country name where the request was sent.', examples: ['France'] })

export type CountryNameSchema = z.infer<typeof CountryNameSchema>

export const CreationDateSchema = z.iso
  .date()
  .meta({ description: 'Date the event was created.', examples: ['2021-11-18T18:49:16+00:00'] })

export type CreationDateSchema = z.infer<typeof CreationDateSchema>

export const CurrencySchema = z
  .string()
  .meta({ description: 'Currency of the price of the request.', examples: ['EUR'] })

export type CurrencySchema = z.infer<typeof CurrencySchema>

export const DurationSchema = z
  .int()
  .meta({ description: 'Duration of the call in seconds.', examples: ['42'] })

export type DurationSchema = z.infer<typeof DurationSchema>

export const PriceSchema = z
  .number()
  .meta({ description: 'Price of the request.', examples: ['0.042'] })

export type PriceSchema = z.infer<typeof PriceSchema>

export const TotalPriceSchema = z
  .number()
  .meta({ description: 'Total price of the request.', examples: ['0.042'] })

export type TotalPriceSchema = z.infer<typeof TotalPriceSchema>

export const CsvAsrSchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    call_date_start: CallStartDateSchema.exactOptional(),
    call_id: RequestIdSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    date_end: CallEndDateSchema.exactOptional(),
    date_start: CallStartDateSchema.exactOptional(),
    direction: DirectionSchema.exactOptional(),
    duration: DurationSchema.exactOptional(),
    from: FromSchema.exactOptional(),
    price: PriceSchema.exactOptional(),
    status: AsrStatusSchema.exactOptional(),
    status_description: AsrStatusDescriptionSchema.exactOptional(),
    to: ToSchema.exactOptional(),
    total_price: TotalPriceSchema.exactOptional(),
  })
  .meta({ description: 'ASR' })

export type CsvAsrSchema = z.infer<typeof CsvAsrSchema>

export const CsvConversationsSchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    application_id: ApplicationIdSchema.exactOptional(),
    client_ref: ClientRefSchema.exactOptional(),
    conversation_id: ConversationIdSchema.exactOptional(),
    creation_date: CreationDateSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    id: CdrIdSchema.exactOptional(),
    price: PriceSchema.exactOptional(),
    request_id: RequestIdSchema.exactOptional(),
    total_price: TotalPriceSchema.exactOptional(),
    user_id: ConversationUserIdSchema.exactOptional(),
  })
  .meta({ description: 'Conversations' })

export type CsvConversationsSchema = z.infer<typeof CsvConversationsSchema>

export const IpVoiceLegIdSchema = z
  .string()
  .meta({ description: 'Id of the call leg.', examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] })

export type IpVoiceLegIdSchema = z.infer<typeof IpVoiceLegIdSchema>

export const IpVoiceStatusSchema = z
  .string()
  .meta({ description: 'Status of the termination of the In-App call.', examples: ['200'] })

export type IpVoiceStatusSchema = z.infer<typeof IpVoiceStatusSchema>

export const CsvInAppVoiceSchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    application_id: ApplicationIdSchema.exactOptional(),
    client_ref: ClientRefSchema.exactOptional(),
    conversation_id: ConversationIdSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    date_end: CallEndDateSchema.exactOptional(),
    date_start: CallStartDateSchema.exactOptional(),
    duration: DurationSchema.exactOptional(),
    id: CdrIdSchema.exactOptional(),
    leg_id: IpVoiceLegIdSchema.exactOptional(),
    price: PriceSchema.exactOptional(),
    request_id: RequestIdSchema.exactOptional(),
    status: IpVoiceStatusSchema.exactOptional(),
    total_price: TotalPriceSchema.exactOptional(),
    user_id: ConversationUserIdSchema.exactOptional(),
  })
  .meta({ description: 'In App Voice' })

export type CsvInAppVoiceSchema = z.infer<typeof CsvInAppVoiceSchema>

export const DateSchema = z.iso
  .date()
  .meta({ description: 'Date of the request.', examples: ['2019-06-28T15:30:00+0000'] })

export type DateSchema = z.infer<typeof DateSchema>

export const MessageBodySchema = z
  .string()
  .meta({
    description:
      'Body of the message sent. Only present if include_message parameter is set to true.',
    examples: ['This is a text message'],
  })

export type MessageBodySchema = z.infer<typeof MessageBodySchema>

export const MessageIdSchema = z
  .string()
  .meta({ description: 'Id of the request.', examples: ['0000000A'] })

export type MessageIdSchema = z.infer<typeof MessageIdSchema>

export const MessagesProviderSchema = z
  .string()
  .meta({ description: 'Provider of the message.', examples: ['whatsapp'] })

export type MessagesProviderSchema = z.infer<typeof MessagesProviderSchema>

export const CsvMessagesInboundSchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    date_received: DateSchema.exactOptional(),
    direction: DirectionSchema.exactOptional(),
    from: FromSchema.exactOptional(),
    message_body: MessageBodySchema.exactOptional(),
    message_id: MessageIdSchema.exactOptional(),
    provider: MessagesProviderSchema.exactOptional(),
    to: ToSchema.exactOptional(),
    total_price: TotalPriceSchema.exactOptional(),
  })
  .meta({ description: 'Inbound Messages' })

export type CsvMessagesInboundSchema = z.infer<typeof CsvMessagesInboundSchema>

export const DateFinalizedSchema = z.iso
  .date()
  .meta({
    description: 'Date when the request was finalized.',
    examples: ['2019-06-28T15:30:00+0000'],
  })

export type DateFinalizedSchema = z.infer<typeof DateFinalizedSchema>

export const MessagesErrorCodeSchema = z
  .string()
  .meta({ description: 'Error code of the message.', examples: ['1300'] })

export type MessagesErrorCodeSchema = z.infer<typeof MessagesErrorCodeSchema>

export const LatencySchema = z
  .int()
  .meta({ description: 'Latency of the request in ms.', examples: ['42'] })

export type LatencySchema = z.infer<typeof LatencySchema>

export const MessagesStatusSchema = z
  .string()
  .meta({ description: 'Status of the message.', examples: ['submitted'] })

export type MessagesStatusSchema = z.infer<typeof MessagesStatusSchema>

export const CsvMessagesOutboundSchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    client_ref: ClientRefSchema.exactOptional(),
    country: CountrySchema.exactOptional(),
    country_name: CountryNameSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    date_finalized: DateFinalizedSchema.exactOptional(),
    date_received: DateSchema.exactOptional(),
    direction: DirectionSchema.exactOptional(),
    error_code: MessagesErrorCodeSchema.exactOptional(),
    from: FromSchema.exactOptional(),
    latency: LatencySchema.exactOptional(),
    message_body: MessageBodySchema.exactOptional(),
    message_id: MessageIdSchema.exactOptional(),
    provider: MessagesProviderSchema.exactOptional(),
    status: MessagesStatusSchema.exactOptional(),
    to: ToSchema.exactOptional(),
    total_price: TotalPriceSchema.exactOptional(),
  })
  .meta({ description: 'Outbound Messages' })

export type CsvMessagesOutboundSchema = z.infer<typeof CsvMessagesOutboundSchema>

export const NiCountrySchema = z
  .string()
  .meta({ description: 'Country of the looked up number.', examples: ['mobile'] })

export type NiCountrySchema = z.infer<typeof NiCountrySchema>

export const NiCountryNameSchema = z
  .string()
  .meta({ description: 'Country name of the looked up number.', examples: ['mobile'] })

export type NiCountryNameSchema = z.infer<typeof NiCountryNameSchema>

export const NiFirstNameSchema = z
  .string()
  .meta({ description: 'First name of the owner of the looked up number.', examples: ['valid'] })

export type NiFirstNameSchema = z.infer<typeof NiFirstNameSchema>

export const NiLastNameSchema = z
  .string()
  .meta({ description: 'Last name of the owner of the looked up number.', examples: ['valid'] })

export type NiLastNameSchema = z.infer<typeof NiLastNameSchema>

export const NiNetworkSchema = z
  .string()
  .meta({ description: 'Network of the looked up number.', examples: ['23415'] })

export type NiNetworkSchema = z.infer<typeof NiNetworkSchema>

export const NiNetworkNameSchema = z
  .string()
  .meta({ description: 'Network name of the looked up number.', examples: ['Vodafone Limited'] })

export type NiNetworkNameSchema = z.infer<typeof NiNetworkNameSchema>

export const NiNetworkTypeSchema = z
  .string()
  .meta({ description: 'Network type of the looked up number.', examples: ['mobile'] })

export type NiNetworkTypeSchema = z.infer<typeof NiNetworkTypeSchema>

export const NiNumberSchema = z
  .string()
  .meta({ description: 'Number looked up for this request.', examples: ['HLR-LOOKUP'] })

export type NiNumberSchema = z.infer<typeof NiNumberSchema>

export const NiPortedSchema = z
  .string()
  .meta({ description: 'Is the looked up number ported.', examples: ['ported'] })

export type NiPortedSchema = z.infer<typeof NiPortedSchema>

export const NiProductTypeSchema = z
  .string()
  .meta({ description: 'Type of Number Insight request.', examples: ['HLR-LOOKUP'] })

export type NiProductTypeSchema = z.infer<typeof NiProductTypeSchema>

export const NiReachableSchema = z
  .string()
  .meta({ description: 'Is the looked up number reachable.', examples: ['reachable'] })

export type NiReachableSchema = z.infer<typeof NiReachableSchema>

export const NiResponseCodeSchema = z
  .string()
  .meta({ description: 'Response code of the Number Insight request.', examples: ['0'] })

export type NiResponseCodeSchema = z.infer<typeof NiResponseCodeSchema>

export const NiStatusSchema = z
  .string()
  .meta({ description: 'Status of the Number Insight request.', examples: ['Success'] })

export type NiStatusSchema = z.infer<typeof NiStatusSchema>

export const NiValidSchema = z
  .string()
  .meta({ description: 'Is the looked up number valid.', examples: ['valid'] })

export type NiValidSchema = z.infer<typeof NiValidSchema>

export const CsvNiSchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    country: NiCountrySchema.exactOptional(),
    country_name: NiCountryNameSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    date_received: DateSchema.exactOptional(),
    first_name: NiFirstNameSchema.exactOptional(),
    last_name: NiLastNameSchema.exactOptional(),
    network: NiNetworkSchema.exactOptional(),
    network_name: NiNetworkNameSchema.exactOptional(),
    network_type: NiNetworkTypeSchema.exactOptional(),
    number: NiNumberSchema.exactOptional(),
    ported: NiPortedSchema.exactOptional(),
    product_type: NiProductTypeSchema.exactOptional(),
    reachable: NiReachableSchema.exactOptional(),
    request_id: RequestIdSchema.exactOptional(),
    response_code: NiResponseCodeSchema.exactOptional(),
    status: NiStatusSchema.exactOptional(),
    total_price: TotalPriceSchema.exactOptional(),
    valid: NiValidSchema.exactOptional(),
  })
  .meta({ description: 'Number Insight' })

export type CsvNiSchema = z.infer<typeof CsvNiSchema>

export const NetworkNameSchema = z
  .string()
  .meta({
    description: 'Name of the network used to send the request.',
    examples: ['Vodafone Limited'],
  })

export type NetworkNameSchema = z.infer<typeof NetworkNameSchema>

export const CsvSmsInboundSchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    country: CountrySchema.exactOptional(),
    country_name: CountryNameSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    date_received: DateSchema.exactOptional(),
    direction: DirectionSchema.exactOptional(),
    from: FromSchema.exactOptional(),
    message_body: MessageBodySchema.exactOptional(),
    message_id: MessageIdSchema.exactOptional(),
    network: NetworkSchema.exactOptional(),
    network_name: NetworkNameSchema.exactOptional(),
    to: ToSchema.exactOptional(),
    total_price: PriceSchema.exactOptional(),
  })
  .meta({ description: 'Inbound SMS' })

export type CsvSmsInboundSchema = z.infer<typeof CsvSmsInboundSchema>

export const ErrorCodeSchema = z
  .string()
  .meta({ description: 'Error code of the request.', examples: ['0'] })

export type ErrorCodeSchema = z.infer<typeof ErrorCodeSchema>

export const ErrorCodeDescriptionSchema = z
  .string()
  .meta({ description: 'Description of the error code of the request.', examples: ['Delivered'] })

export type ErrorCodeDescriptionSchema = z.infer<typeof ErrorCodeDescriptionSchema>

export const CsvSmsOutboundSchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    client_ref: ClientRefSchema.exactOptional(),
    country: CountrySchema.exactOptional(),
    country_name: CountryNameSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    date_finalized: DateFinalizedSchema.exactOptional(),
    date_received: DateSchema.exactOptional(),
    direction: DirectionSchema.exactOptional(),
    error_code: ErrorCodeSchema.exactOptional(),
    error_code_description: ErrorCodeDescriptionSchema.exactOptional(),
    from: FromSchema.exactOptional(),
    latency: LatencySchema.exactOptional(),
    message_body: MessageBodySchema.exactOptional(),
    message_id: MessageIdSchema.exactOptional(),
    network: NetworkSchema.exactOptional(),
    network_name: NetworkNameSchema.exactOptional(),
    status: SmsStatusSchema.exactOptional(),
    to: ToSchema.exactOptional(),
    total_price: PriceSchema.exactOptional(),
  })
  .meta({ description: 'Outbound SMS' })

export type CsvSmsOutboundSchema = z.infer<typeof CsvSmsOutboundSchema>

export const EstimatedPriceSchema = z
  .string()
  .meta({ description: 'Estimated price of the verify request.', examples: ['0.042'] })

export type EstimatedPriceSchema = z.infer<typeof EstimatedPriceSchema>

export const FirstEventDateSchema = z.iso
  .date()
  .meta({ description: 'Date of the first verify event.', examples: ['2019-06-28T15:30:00+0000'] })

export type FirstEventDateSchema = z.infer<typeof FirstEventDateSchema>

export const LastEventDateSchema = z.iso
  .date()
  .meta({ description: 'Date of the last verify event.', examples: ['2019-06-28T15:30:00+0000'] })

export type LastEventDateSchema = z.infer<typeof LastEventDateSchema>

export const LocaleSchema = z
  .string()
  .meta({ description: 'Locale used for the TTS.', examples: ['en-gb'] })

export type LocaleSchema = z.infer<typeof LocaleSchema>

export const NumberTypeSchema = z
  .string()
  .meta({ description: 'Type of phone number to which requests are sent.', examples: ['MOBILE'] })

export type NumberTypeSchema = z.infer<typeof NumberTypeSchema>

export const PricingModelSchema = z
  .string()
  .meta({ description: 'Pricing model used for this request.', examples: ['0'] })

export type PricingModelSchema = z.infer<typeof PricingModelSchema>

export const SmsEventCountSchema = z
  .int()
  .meta({ description: 'Number of sms sent for this verify request.', examples: ['1'] })

export type SmsEventCountSchema = z.infer<typeof SmsEventCountSchema>

export const TtsEventCountSchema = z
  .int()
  .meta({ description: 'Number of tts sent for this verify request.', examples: ['1'] })

export type TtsEventCountSchema = z.infer<typeof TtsEventCountSchema>

export const VerifyStatusSchema = z
  .string()
  .meta({ description: 'Status of the verify request.', examples: ['SUCCESS'] })

export type VerifyStatusSchema = z.infer<typeof VerifyStatusSchema>

export const CsvVerifySchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    country: CountrySchema.exactOptional(),
    country_name: CountryNameSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    date_finalized: DateFinalizedSchema.exactOptional(),
    date_received: DateSchema.exactOptional(),
    estimated_price: EstimatedPriceSchema.exactOptional(),
    first_event_date: FirstEventDateSchema.exactOptional(),
    from: FromSchema.exactOptional(),
    last_event_date: LastEventDateSchema.exactOptional(),
    locale: LocaleSchema.exactOptional(),
    network: NetworkSchema.exactOptional(),
    network_name: NetworkNameSchema.exactOptional(),
    number_type: NumberTypeSchema.exactOptional(),
    price: PriceSchema.exactOptional(),
    pricing_model: PricingModelSchema.exactOptional(),
    request_id: RequestIdSchema.exactOptional(),
    sms_event_count: SmsEventCountSchema.exactOptional(),
    to: ToSchema.exactOptional(),
    tts_event_count: TtsEventCountSchema.exactOptional(),
    verify_status: VerifyStatusSchema.exactOptional(),
  })
  .meta({ description: 'Verify' })

export type CsvVerifySchema = z.infer<typeof CsvVerifySchema>

export const VoiceStatusDescriptionSchema = z
  .string()
  .meta({
    description: 'Description of the status of the call.',
    examples: ['The call was successful.'],
  })

export type VoiceStatusDescriptionSchema = z.infer<typeof VoiceStatusDescriptionSchema>

export const CsvVoiceSchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    call_id: RequestIdSchema.exactOptional(),
    country: CountrySchema.exactOptional(),
    country_name: CountryNameSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    date_end: CallEndDateSchema.exactOptional(),
    date_start: CallStartDateSchema.exactOptional(),
    direction: DirectionSchema.exactOptional(),
    duration: DurationSchema.exactOptional(),
    from: FromSchema.exactOptional(),
    network: NetworkSchema.exactOptional(),
    network_name: NetworkNameSchema.exactOptional(),
    price: PriceSchema.exactOptional(),
    status: VoiceStatusSchema.exactOptional(),
    status_description: VoiceStatusDescriptionSchema.exactOptional(),
    to: ToSchema.exactOptional(),
    total_price: TotalPriceSchema.exactOptional(),
  })
  .meta({ description: 'Voice Call' })

export type CsvVoiceSchema = z.infer<typeof CsvVoiceSchema>

export const CsvWebsocketsSchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    call_id: RequestIdSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    date_end: CallEndDateSchema.exactOptional(),
    date_start: CallStartDateSchema.exactOptional(),
    duration: DurationSchema.exactOptional(),
    price: PriceSchema.exactOptional(),
    status: WebsocketStatusSchema.exactOptional(),
    total_price: TotalPriceSchema.exactOptional(),
  })
  .meta({ description: 'WebSocket Call' })

export type CsvWebsocketsSchema = z.infer<typeof CsvWebsocketsSchema>

export const FileIdSchema = z
  .string()
  .meta({
    description: 'Id of the generated report file.',
    examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
  })

export type FileIdSchema = z.infer<typeof FileIdSchema>

export const IdsNotFoundSchema = z
  .string()
  .meta({
    description:
      'If you request multiple records using a comma-separated list of UUIDs, then the UUIDs of any records not found are listed in this field.',
    examples: ['7b10a0c2-1a05-11eb-bad9-38f9d331649,7b1091b8-1a05-11eb-bad9-38f9d331493'],
  })

export type IdsNotFoundSchema = z.infer<typeof IdsNotFoundSchema>

export const InAppVoiceResponseCreateReportSchema = z
  .intersection(ReportResponseCreateReportSchema, InAppVoiceFieldsSchema)
  .meta({ description: 'In App Voice' })

export type InAppVoiceResponseCreateReportSchema = z.infer<
  typeof InAppVoiceResponseCreateReportSchema
>

export const InAppVoiceResponseGetReportSchema = z
  .intersection(ReportResponseSchema, InAppVoiceFieldsSchema)
  .meta({ description: 'In App Voice' })

export type InAppVoiceResponseGetReportSchema = z.infer<typeof InAppVoiceResponseGetReportSchema>

export const InstanceSchema = z.string().meta({ examples: ['f94b4e56604e07e5e5ad5a7228618f81'] })

export type InstanceSchema = z.infer<typeof InstanceSchema>

export const JsonSmsInboundSchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    country: CountrySchema.exactOptional(),
    country_name: CountryNameSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    date_received: DateSchema.exactOptional(),
    direction: z
      .intersection(DirectionSchema, z.any().meta({ examples: ['inbound'] }))
      .exactOptional(),
    from: FromSchema.exactOptional(),
    message_id: MessageIdSchema.exactOptional(),
    network: NetworkSchema.exactOptional(),
    network_name: NetworkNameSchema.exactOptional(),
    to: ToSchema.exactOptional(),
    total_price: PriceSchema.exactOptional(),
  })
  .meta({ description: 'Inbound SMS' })

export type JsonSmsInboundSchema = z.infer<typeof JsonSmsInboundSchema>

export const JsonSmsInboundWithBodySchema = z.intersection(
  JsonSmsInboundSchema,
  z.object({ message_body: MessageBodySchema.exactOptional() }),
)

export type JsonSmsInboundWithBodySchema = z.infer<typeof JsonSmsInboundWithBodySchema>

export const JsonSmsOutboundSchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    client_ref: ClientRefSchema.exactOptional(),
    concatenated: ConcatenatedSchema.exactOptional(),
    country: CountrySchema.exactOptional(),
    country_name: CountryNameSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    date_finalized: DateFinalizedSchema.exactOptional(),
    date_received: DateSchema.exactOptional(),
    direction: DirectionSchema.exactOptional(),
    error_code: ErrorCodeSchema.exactOptional(),
    error_code_description: ErrorCodeDescriptionSchema.exactOptional(),
    from: FromSchema.exactOptional(),
    latency: LatencySchema.exactOptional(),
    message_id: MessageIdSchema.exactOptional(),
    network: NetworkSchema.exactOptional(),
    network_name: NetworkNameSchema.exactOptional(),
    status: SmsStatusSchema.exactOptional(),
    to: ToSchema.exactOptional(),
    total_price: PriceSchema.exactOptional(),
  })
  .meta({ description: 'Outbound SMS' })

export type JsonSmsOutboundSchema = z.infer<typeof JsonSmsOutboundSchema>

export const JsonSmsOutboundWithBodySchema = z.intersection(
  JsonSmsOutboundSchema,
  z.object({ message_body: MessageBodySchema.exactOptional() }),
)

export type JsonSmsOutboundWithBodySchema = z.infer<typeof JsonSmsOutboundWithBodySchema>

export const MessagesResponseCreateReportSchema = z
  .intersection(ReportResponseCreateReportSchema, MessagesFieldsSchema)
  .meta({ description: 'Messages' })

export type MessagesResponseCreateReportSchema = z.infer<typeof MessagesResponseCreateReportSchema>

export const MessagesResponseGetReportSchema = z
  .intersection(ReportResponseSchema, MessagesFieldsSchema)
  .meta({ description: 'Messages' })

export type MessagesResponseGetReportSchema = z.infer<typeof MessagesResponseGetReportSchema>

export const NumberInsightResponseCreateReportSchema = z
  .intersection(ReportResponseCreateReportSchema, NumberInsightFieldsSchema)
  .meta({ description: 'Number Insight' })

export type NumberInsightResponseCreateReportSchema = z.infer<
  typeof NumberInsightResponseCreateReportSchema
>

export const NumberInsightResponseGetReportSchema = z
  .intersection(ReportResponseSchema, NumberInsightFieldsSchema)
  .meta({ description: 'Number Insight' })

export type NumberInsightResponseGetReportSchema = z.infer<
  typeof NumberInsightResponseGetReportSchema
>

export const ReportResponseTopLevelSchema = z.object({
  _links: z
    .object({
      self: z
        .object({
          href: z
            .string()
            .meta({
              examples: [
                'https://api.nexmo.com/v2/reports/records?product=SMS&direction=outbound&date_start=2020-03-05T13%3A00%3A00Z&date_end=2020-03-05T14%0A00%3A00Z&account_id=abcdef01',
              ],
            })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  account_id: AccountIdSchema.exactOptional(),
  currency: CurrencySchema.exactOptional(),
  ids_not_found: IdsNotFoundSchema.exactOptional(),
  price: PriceSchema.exactOptional(),
  received_at: ReceiveTimeSchema.exactOptional(),
  request_id: RequestIdSchema.exactOptional(),
  request_status: RequestStatusSchema.exactOptional(),
})

export type ReportResponseTopLevelSchema = z.infer<typeof ReportResponseTopLevelSchema>

export const SmsResponseCreateReportSchema = z
  .intersection(ReportResponseCreateReportSchema, SmsFieldsSchema)
  .meta({ description: 'SMS' })

export type SmsResponseCreateReportSchema = z.infer<typeof SmsResponseCreateReportSchema>

export const SmsResponseGetReportSchema = z
  .intersection(ReportResponseSchema, SmsFieldsSchema)
  .meta({ description: 'SMS' })

export type SmsResponseGetReportSchema = z.infer<typeof SmsResponseGetReportSchema>

export const VerifyApiResponseCreateReportSchema = z
  .intersection(ReportResponseCreateReportSchema, VerifyApiFieldsSchema)
  .meta({ description: 'Verify' })

export type VerifyApiResponseCreateReportSchema = z.infer<
  typeof VerifyApiResponseCreateReportSchema
>

export const VerifyApiResponseGetReportSchema = z
  .intersection(ReportResponseSchema, VerifyApiFieldsSchema)
  .meta({ description: 'Verify' })

export type VerifyApiResponseGetReportSchema = z.infer<typeof VerifyApiResponseGetReportSchema>

export const VoiceCallResponseCreateReportSchema = z
  .intersection(ReportResponseCreateReportSchema, VoiceCallFieldsSchema)
  .meta({ description: 'Voice Call' })

export type VoiceCallResponseCreateReportSchema = z.infer<
  typeof VoiceCallResponseCreateReportSchema
>

export const VoiceCallResponseGetReportSchema = z
  .intersection(ReportResponseSchema, VoiceCallFieldsSchema)
  .meta({ description: 'Voice Call' })

export type VoiceCallResponseGetReportSchema = z.infer<typeof VoiceCallResponseGetReportSchema>

export const WebsocketCallResponseCreateReportSchema = z
  .intersection(ReportResponseCreateReportSchema, WebsocketCallFieldsSchema)
  .meta({ description: 'WebSocket Call' })

export type WebsocketCallResponseCreateReportSchema = z.infer<
  typeof WebsocketCallResponseCreateReportSchema
>

export const WebsocketCallResponseGetReportSchema = z
  .intersection(ReportResponseSchema, WebsocketCallFieldsSchema)
  .meta({ description: 'WebSocket Call' })

export type WebsocketCallResponseGetReportSchema = z.infer<
  typeof WebsocketCallResponseGetReportSchema
>
