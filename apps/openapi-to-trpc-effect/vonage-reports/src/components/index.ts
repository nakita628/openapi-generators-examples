import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'

export const AccountIdSchema = Schema.String.annotate({
  description:
    'The account ID (API key) you wish to search for. This can differ from the API key in the authorization header because some accounts can request reports for other accounts, e.g. a primary account owner wants to create a report for one of its subaccounts.',
  jsonSchemaExamples: ['abcdef01'],
})

export type AccountIdSchema = Schema.Schema.Type<typeof AccountIdSchema>

export const CallbackUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
).annotate({
  description:
    'URL to send a callback upon completion of the report. This POST callback contains the same information as the response to [Get status of report](/api/reports#get-report).',
  jsonSchemaExamples: ['https://requestb.in/12345'],
})

export type CallbackUrlSchema = Schema.Schema.Type<typeof CallbackUrlSchema>

export const DateEndSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description:
    'ISO-8601 extended time zone offset or ISO-8601 UTC zone offset formatted date (format `yyyy-mm-ddThh:mm:ss[.sss]±hh:mm` or `yyyy-mm-ddThh:mm:ss[.sss]Z`) for when report should end.  It is exclusive, i.e. the provided value is strictly greater than the value in the field `date_received` in the CDR. <br>If unspecified, defaults to the current time.\n',
  jsonSchemaExamples: ['2018-01-01T00:00:00+00:00'],
})

export type DateEndSchema = Schema.Schema.Type<typeof DateEndSchema>

export const DateStartSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description:
    'ISO-8601 extended time zone offset or ISO-8601 UTC zone offset formatted date (format `yyyy-mm-ddThh:mm:ss[.sss]±hh:mm` or `yyyy-mm-ddThh:mm:ss[.sss]Z`) for when reports  should begin. It filters on the time the API call was received by Vonage and corresponds to the field `date_received` (`date_start` for Voice) in the report file. It is inclusive, i.e. the provided value is less than or equal to the value in the field `date_received` (`date_start` for Voice) in the CDR.<br>If unspecified, defaults  to seven days ago.\n',
  jsonSchemaExamples: ['2017-12-01T00:00:00+00:00'],
})

export type DateStartSchema = Schema.Schema.Type<typeof DateStartSchema>

export const IncludeSubaccountsSchema = Schema.Literals([true, false])
  .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
  .annotate({
    description: 'Whether to include subaccounts or not.',
    jsonSchemaExamples: ['false'],
  })

export type IncludeSubaccountsSchema = Schema.Schema.Type<typeof IncludeSubaccountsSchema>

export const ProductSchema = Schema.Literals([
  'SMS',
  'VOICE-CALL',
  'IN-APP-VOICE',
  'WEBSOCKET-CALL',
  'VERIFY-API',
  'NUMBER-INSIGHT',
  'MESSAGES',
  'CONVERSATIONS',
  'ASR',
]).annotate({
  description: 'Which product you wish to generate a report for.',
  jsonSchemaExamples: ['SMS'],
})

export type ProductSchema = Schema.Schema.Type<typeof ProductSchema>

export const ReportRequestSchema = Schema.Struct({
  account_id: AccountIdSchema,
  callback_url: Schema.optionalKey(CallbackUrlSchema),
  date_end: Schema.optionalKey(DateEndSchema),
  date_start: Schema.optionalKey(DateStartSchema),
  include_subaccounts: Schema.optionalKey(IncludeSubaccountsSchema),
  product: ProductSchema,
})

export type ReportRequestSchema = Schema.Schema.Type<typeof ReportRequestSchema>

export const DirectionSchema = Schema.Literals(['inbound', 'outbound']).annotate({
  description:
    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
  jsonSchemaExamples: ['outbound'],
})

export type DirectionSchema = Schema.Schema.Type<typeof DirectionSchema>

export const FromSchema = Schema.String.annotate({
  description: 'Request from this number.',
  jsonSchemaExamples: ['441234567890'],
})

export type FromSchema = Schema.Schema.Type<typeof FromSchema>

export const ProductAsrSchema = Schema.Literals([
  'SMS',
  'VOICE-CALL',
  'IN-APP-VOICE',
  'WEBSOCKET-CALL',
  'VERIFY-API',
  'NUMBER-INSIGHT',
  'MESSAGES',
  'CONVERSATIONS',
  'ASR',
]).annotate({
  description: 'Which product you wish to generate a report for.',
  jsonSchemaExamples: ['ASR'],
})

export type ProductAsrSchema = Schema.Schema.Type<typeof ProductAsrSchema>

export const AsrStatusSchema = Schema.Literals(['ok', 'error']).annotate({
  description: 'Search only for ASR with corresponding status.',
  jsonSchemaExamples: ['ok'],
})

export type AsrStatusSchema = Schema.Schema.Type<typeof AsrStatusSchema>

export const ToSchema = Schema.String.annotate({
  description: 'Request to this number.',
  jsonSchemaExamples: ['441234567890'],
})

export type ToSchema = Schema.Schema.Type<typeof ToSchema>

export const AsrFieldsSchema = Schema.Struct({
  direction: Schema.optionalKey(DirectionSchema),
  from: Schema.optionalKey(FromSchema),
  product: Schema.optionalKey(ProductAsrSchema),
  status: Schema.optionalKey(AsrStatusSchema),
  to: Schema.optionalKey(ToSchema),
}).annotate({ description: 'ASR' })

export type AsrFieldsSchema = Schema.Schema.Type<typeof AsrFieldsSchema>

export const ASRSchema = (() => {
  const M0 = ReportRequestSchema
  const M1 = AsrFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'ASR' })

export type ASRSchema = Schema.Schema.Type<typeof ASRSchema>

export const ConversationIdSchema = Schema.String.annotate({
  description:
    'Search only for events sent to this particular Conversation. This should include the "CON-" prefix.',
  jsonSchemaExamples: ['CON-abc123'],
})

export type ConversationIdSchema = Schema.Schema.Type<typeof ConversationIdSchema>

export const ProductConversationsSchema = Schema.Literals([
  'SMS',
  'VOICE-CALL',
  'IN-APP-VOICE',
  'WEBSOCKET-CALL',
  'VERIFY-API',
  'NUMBER-INSIGHT',
  'MESSAGES',
  'CONVERSATIONS',
  'ASR',
]).annotate({
  description: 'Which product you wish to generate a report for.',
  jsonSchemaExamples: ['CONVERSATIONS'],
})

export type ProductConversationsSchema = Schema.Schema.Type<typeof ProductConversationsSchema>

export const StatusSchema = Schema.String.annotate({
  description: 'Search only for conversation events with the specified event status.',
  jsonSchemaExamples: ['0'],
})

export type StatusSchema = Schema.Schema.Type<typeof StatusSchema>

export const ConversationsFieldsSchema = Schema.Struct({
  conversation_id: Schema.optionalKey(ConversationIdSchema),
  product: Schema.optionalKey(ProductConversationsSchema),
  status: Schema.optionalKey(StatusSchema),
}).annotate({ description: 'Conversations' })

export type ConversationsFieldsSchema = Schema.Schema.Type<typeof ConversationsFieldsSchema>

export const CONVERSATIONSSchema = (() => {
  const M0 = ReportRequestSchema
  const M1 = ConversationsFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Conversations' })

export type CONVERSATIONSSchema = Schema.Schema.Type<typeof CONVERSATIONSSchema>

export const CallConversationIdSchema = Schema.String.annotate({
  description:
    'Search only for In App Voive calls attached to this particular Conversation. This should include the "CON-" prefix.',
  jsonSchemaExamples: ['CON-abc123'],
})

export type CallConversationIdSchema = Schema.Schema.Type<typeof CallConversationIdSchema>

export const ProductInAppVoiceSchema = Schema.Literals([
  'SMS',
  'VOICE-CALL',
  'IN-APP-VOICE',
  'WEBSOCKET-CALL',
  'VERIFY-API',
  'NUMBER-INSIGHT',
  'MESSAGES',
  'CONVERSATIONS',
  'ASR',
]).annotate({
  description: 'Which product you wish to generate a report for.',
  jsonSchemaExamples: ['IN-APP-VOICE'],
})

export type ProductInAppVoiceSchema = Schema.Schema.Type<typeof ProductInAppVoiceSchema>

export const InAppVoiceFieldsSchema = Schema.Struct({
  conversation_id: Schema.optionalKey(CallConversationIdSchema),
  product: Schema.optionalKey(ProductInAppVoiceSchema),
}).annotate({ description: 'In App Voice' })

export type InAppVoiceFieldsSchema = Schema.Schema.Type<typeof InAppVoiceFieldsSchema>

export const INAPPVOICESchema = (() => {
  const M0 = ReportRequestSchema
  const M1 = InAppVoiceFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'In App Voice' })

export type INAPPVOICESchema = Schema.Schema.Type<typeof INAPPVOICESchema>

export const IdSchema = Schema.String.annotate({
  description: 'Search only messages with the specified uuid.',
  jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
})

export type IdSchema = Schema.Schema.Type<typeof IdSchema>

export const IncludeMessageSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({
  description: 'Include the text of messages in the report.',
  jsonSchemaExamples: ['true'],
})

export type IncludeMessageSchema = Schema.Schema.Type<typeof IncludeMessageSchema>

export const ProductMessagesSchema = Schema.Literals([
  'SMS',
  'VOICE-CALL',
  'IN-APP-VOICE',
  'VERIFY-API',
  'NUMBER-INSIGHT',
  'MESSAGES',
  'CONVERSATIONS',
  'ASR',
]).annotate({
  description: 'Which product you wish to generate a report for.',
  jsonSchemaExamples: ['MESSAGES'],
})

export type ProductMessagesSchema = Schema.Schema.Type<typeof ProductMessagesSchema>

export const MessagesFieldsSchema = Schema.StructWithRest(
  Schema.Struct({
    direction: DirectionSchema,
    from: Schema.optionalKey(FromSchema),
    id: Schema.optionalKey(IdSchema),
    include_message: Schema.optionalKey(IncludeMessageSchema),
    product: ProductMessagesSchema,
    to: Schema.optionalKey(ToSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['account_id'].every((key) => key in input)))
  .annotate({ description: 'Messages' })

export type MessagesFieldsSchema = Schema.Schema.Type<typeof MessagesFieldsSchema>

export const MESSAGESSchema = (() => {
  const M0 = ReportRequestSchema
  const M1 = MessagesFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Messages' })

export type MESSAGESSchema = Schema.Schema.Type<typeof MESSAGESSchema>

export const NetworkSchema = Schema.String.annotate({
  description: 'Network used to send the request.',
  jsonSchemaExamples: ['23415'],
})

export type NetworkSchema = Schema.Schema.Type<typeof NetworkSchema>

export const NumberSchema = Schema.String.annotate({
  description: 'Search only request for the target number.',
  jsonSchemaExamples: ['441234567890'],
})

export type NumberSchema = Schema.Schema.Type<typeof NumberSchema>

export const ProductNiSchema = Schema.Literals([
  'SMS',
  'VOICE-CALL',
  'IN-APP-VOICE',
  'WEBSOCKET-CALL',
  'VERIFY-API',
  'NUMBER-INSIGHT',
  'MESSAGES',
  'CONVERSATIONS',
  'ASR',
]).annotate({
  description: 'Which product you wish to generate a report for.',
  jsonSchemaExamples: ['NUMBER-INSIGHT'],
})

export type ProductNiSchema = Schema.Schema.Type<typeof ProductNiSchema>

export const NumberInsightFieldsSchema = Schema.Struct({
  network: Schema.optionalKey(NetworkSchema),
  number: Schema.optionalKey(NumberSchema),
  product: Schema.optionalKey(ProductNiSchema),
}).annotate({ description: 'Number Insight' })

export type NumberInsightFieldsSchema = Schema.Schema.Type<typeof NumberInsightFieldsSchema>

export const NUMBERINSIGHTSchema = (() => {
  const M0 = ReportRequestSchema
  const M1 = NumberInsightFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Number Insight' })

export type NUMBERINSIGHTSchema = Schema.Schema.Type<typeof NUMBERINSIGHTSchema>

export const AccountRefSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 40, { expected: 'a string of 40 characters' }),
).annotate({ description: 'Search for messages with this `account_ref`.' })

export type AccountRefSchema = Schema.Schema.Type<typeof AccountRefSchema>

export const ClientRefSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 40, { expected: 'a string of 40 characters' }),
).annotate({ description: 'Search for messages with this `client_ref`.' })

export type ClientRefSchema = Schema.Schema.Type<typeof ClientRefSchema>

export const ProductSmsSchema = Schema.Literals([
  'SMS',
  'VOICE-CALL',
  'IN-APP-VOICE',
  'WEBSOCKET-CALL',
  'VERIFY-API',
  'NUMBER-INSIGHT',
  'MESSAGES',
  'CONVERSATIONS',
  'ASR',
]).annotate({
  description: 'Which product you wish to generate a report for.',
  jsonSchemaExamples: ['SMS'],
})

export type ProductSmsSchema = Schema.Schema.Type<typeof ProductSmsSchema>

export const ShowConcatenatedSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({
  description: 'Indicates whether the SMS was split up into multiple parts (due to its length).',
  jsonSchemaExamples: ['false'],
})

export type ShowConcatenatedSchema = Schema.Schema.Type<typeof ShowConcatenatedSchema>

export const SmsStatusSchema = Schema.Literals([
  'delivered',
  'expired',
  'failed',
  'rejected',
  'accepted',
  'buffered',
  'unknown',
]).annotate({
  description: 'Search only for sms with the corresponding status.',
  jsonSchemaExamples: ['delivered'],
})

export type SmsStatusSchema = Schema.Schema.Type<typeof SmsStatusSchema>

export const SmsFieldsSchema = Schema.StructWithRest(
  Schema.Struct({
    account_ref: Schema.optionalKey(AccountRefSchema),
    client_ref: Schema.optionalKey(ClientRefSchema),
    direction: DirectionSchema,
    from: Schema.optionalKey(FromSchema),
    include_message: Schema.optionalKey(IncludeMessageSchema),
    network: Schema.optionalKey(NetworkSchema),
    product: ProductSmsSchema,
    show_concatenated: Schema.optionalKey(ShowConcatenatedSchema),
    status: Schema.optionalKey(SmsStatusSchema),
    to: Schema.optionalKey(ToSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['account_id'].every((key) => key in input)))
  .annotate({ description: 'SMS' })

export type SmsFieldsSchema = Schema.Schema.Type<typeof SmsFieldsSchema>

export const SMSSchema = (() => {
  const M0 = ReportRequestSchema
  const M1 = SmsFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'SMS' })

export type SMSSchema = Schema.Schema.Type<typeof SMSSchema>

export const ProductVerifySchema = Schema.Literals([
  'SMS',
  'VOICE-CALL',
  'IN-APP-VOICE',
  'WEBSOCKET-CALL',
  'VERIFY-API',
  'NUMBER-INSIGHT',
  'MESSAGES',
  'CONVERSATIONS',
  'ASR',
]).annotate({
  description: 'Which product you wish to generate a report for.',
  jsonSchemaExamples: ['VERIFY-API'],
})

export type ProductVerifySchema = Schema.Schema.Type<typeof ProductVerifySchema>

export const VerifyApiFieldsSchema = Schema.Struct({
  network: Schema.optionalKey(NetworkSchema),
  product: Schema.optionalKey(ProductVerifySchema),
  to: Schema.optionalKey(ToSchema),
}).annotate({ description: 'Verify' })

export type VerifyApiFieldsSchema = Schema.Schema.Type<typeof VerifyApiFieldsSchema>

export const VERIFYAPISchema = (() => {
  const M0 = ReportRequestSchema
  const M1 = VerifyApiFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Verify' })

export type VERIFYAPISchema = Schema.Schema.Type<typeof VERIFYAPISchema>

export const ProductVoiceSchema = Schema.Literals([
  'SMS',
  'VOICE-CALL',
  'IN-APP-VOICE',
  'WEBSOCKET-CALL',
  'VERIFY-API',
  'NUMBER-INSIGHT',
  'MESSAGES',
  'CONVERSATIONS',
  'ASR',
]).annotate({
  description: 'Which product you wish to generate a report for.',
  jsonSchemaExamples: ['VOICE-CALL'],
})

export type ProductVoiceSchema = Schema.Schema.Type<typeof ProductVoiceSchema>

export const VoiceStatusSchema = Schema.Literals([
  'answered',
  'machine',
  'error',
  'failed',
]).annotate({
  description: 'Search only for voice call with the corresponding status.',
  jsonSchemaExamples: ['started'],
})

export type VoiceStatusSchema = Schema.Schema.Type<typeof VoiceStatusSchema>

export const VoiceCallFieldsSchema = Schema.Struct({
  direction: Schema.optionalKey(DirectionSchema),
  from: Schema.optionalKey(FromSchema),
  network: Schema.optionalKey(NetworkSchema),
  product: Schema.optionalKey(ProductVoiceSchema),
  status: Schema.optionalKey(VoiceStatusSchema),
  to: Schema.optionalKey(ToSchema),
}).annotate({ description: 'Voice Call' })

export type VoiceCallFieldsSchema = Schema.Schema.Type<typeof VoiceCallFieldsSchema>

export const VOICECALLSchema = (() => {
  const M0 = ReportRequestSchema
  const M1 = VoiceCallFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Voice Call' })

export type VOICECALLSchema = Schema.Schema.Type<typeof VOICECALLSchema>

export const ProductWebsocketSchema = Schema.Literals([
  'SMS',
  'VOICE-CALL',
  'IN-APP-VOICE',
  'WEBSOCKET-CALL',
  'VERIFY-API',
  'NUMBER-INSIGHT',
  'MESSAGES',
  'CONVERSATIONS',
  'ASR',
]).annotate({
  description: 'Which product you wish to generate a report for.',
  jsonSchemaExamples: ['WEBSOCKET-CALL'],
})

export type ProductWebsocketSchema = Schema.Schema.Type<typeof ProductWebsocketSchema>

export const WebsocketStatusSchema = Schema.String.annotate({
  description: 'Search only for WebSocket call with corresponding status.',
  jsonSchemaExamples: [200],
})

export type WebsocketStatusSchema = Schema.Schema.Type<typeof WebsocketStatusSchema>

export const WebsocketCallFieldsSchema = Schema.Struct({
  product: Schema.optionalKey(ProductWebsocketSchema),
  status: Schema.optionalKey(WebsocketStatusSchema),
}).annotate({ description: 'WebSocket Call' })

export type WebsocketCallFieldsSchema = Schema.Schema.Type<typeof WebsocketCallFieldsSchema>

export const WEBSOCKETCALLSchema = (() => {
  const M0 = ReportRequestSchema
  const M1 = WebsocketCallFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'WebSocket Call' })

export type WEBSOCKETCALLSchema = Schema.Schema.Type<typeof WEBSOCKETCALLSchema>

export const LinksSchema = Schema.Struct({
  download_report: Schema.optionalKey(
    Schema.Struct({
      href: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'URL pointing to the generated report.',
          jsonSchemaExamples: [
            'https://api.nexmo.com/v3/media/aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
          ],
        }),
      ),
    }),
  ),
  self: Schema.optionalKey(
    Schema.Struct({
      href: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'URI of this document.',
          jsonSchemaExamples: [
            'https://api.nexmo.com/v2/reports/aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
          ],
        }),
      ),
    }),
  ),
})

export type LinksSchema = Schema.Schema.Type<typeof LinksSchema>

export const LinksCreateReportSchema = Schema.Struct({
  self: Schema.optionalKey(
    Schema.Struct({
      href: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'URI of this document.',
          jsonSchemaExamples: [
            'https://api.nexmo.com/v2/reports/aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
          ],
        }),
      ),
    }),
  ),
})

export type LinksCreateReportSchema = Schema.Schema.Type<typeof LinksCreateReportSchema>

export const ApplicationIdSchema = Schema.String.annotate({
  description: 'Search only for requests attached to a particular Application ID.',
})

export type ApplicationIdSchema = Schema.Schema.Type<typeof ApplicationIdSchema>

export const ReceiveTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description: 'Time at which the report request was received by the service.',
  jsonSchemaExamples: ['2019-06-28T15:30:00+0000'],
})

export type ReceiveTimeSchema = Schema.Schema.Type<typeof ReceiveTimeSchema>

export const RequestIdSchema = Schema.String.annotate({
  description: 'UUID of the request.',
  jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
})

export type RequestIdSchema = Schema.Schema.Type<typeof RequestIdSchema>

export const RequestStatusCreateReportSchema = Schema.Literals([
  'PENDING',
  'PROCESSING',
  'SUCCESS',
  'ABORTED',
  'FAILED',
  'TRUNCATED',
]).annotate({ description: 'Status of the request.', jsonSchemaExamples: ['PENDING'] })

export type RequestStatusCreateReportSchema = Schema.Schema.Type<
  typeof RequestStatusCreateReportSchema
>

export const StartTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description: 'Time at which the report processing of the report has started.',
  jsonSchemaExamples: ['2019-06-28T15:30:00+0000'],
})

export type StartTimeSchema = Schema.Schema.Type<typeof StartTimeSchema>

export const ReportResponseCreateReportSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksCreateReportSchema),
  account_id: Schema.optionalKey(AccountIdSchema),
  callback_url: Schema.optionalKey(CallbackUrlSchema),
  date_end: Schema.optionalKey(DateEndSchema),
  date_start: Schema.optionalKey(DateStartSchema),
  include_subaccounts: Schema.optionalKey(IncludeSubaccountsSchema),
  product: Schema.optionalKey(ProductSchema),
  receive_time: Schema.optionalKey(ReceiveTimeSchema),
  request_id: Schema.optionalKey(RequestIdSchema),
  request_status: Schema.optionalKey(RequestStatusCreateReportSchema),
  start_time: Schema.optionalKey(StartTimeSchema),
})

export type ReportResponseCreateReportSchema = Schema.Schema.Type<
  typeof ReportResponseCreateReportSchema
>

export const AsrResponseCreateReportSchema = (() => {
  const M0 = ReportResponseCreateReportSchema
  const M1 = AsrFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'ASR' })

export type AsrResponseCreateReportSchema = Schema.Schema.Type<typeof AsrResponseCreateReportSchema>

export const ItemsCountSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'The number of rows in the resulting file (when report has been completed).',
})

export type ItemsCountSchema = Schema.Schema.Type<typeof ItemsCountSchema>

export const RequestStatusSchema = Schema.Literals([
  'PENDING',
  'PROCESSING',
  'SUCCESS',
  'ABORTED',
  'FAILED',
  'TRUNCATED',
]).annotate({ description: 'Status of the request.', jsonSchemaExamples: ['SUCCESS'] })

export type RequestStatusSchema = Schema.Schema.Type<typeof RequestStatusSchema>

export const ReportResponseSchema = Schema.Struct({
  _links: Schema.optionalKey(LinksSchema),
  account_id: Schema.optionalKey(AccountIdSchema),
  callback_url: Schema.optionalKey(CallbackUrlSchema),
  date_end: Schema.optionalKey(DateEndSchema),
  date_start: Schema.optionalKey(DateStartSchema),
  include_subaccounts: Schema.optionalKey(IncludeSubaccountsSchema),
  items_count: Schema.optionalKey(ItemsCountSchema),
  product: Schema.optionalKey(ProductSchema),
  receive_time: Schema.optionalKey(ReceiveTimeSchema),
  request_id: Schema.optionalKey(RequestIdSchema),
  request_status: Schema.optionalKey(RequestStatusSchema),
  start_time: Schema.optionalKey(StartTimeSchema),
})

export type ReportResponseSchema = Schema.Schema.Type<typeof ReportResponseSchema>

export const AsrResponseGetReportSchema = (() => {
  const M0 = ReportResponseSchema
  const M1 = AsrFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'ASR' })

export type AsrResponseGetReportSchema = Schema.Schema.Type<typeof AsrResponseGetReportSchema>

export const AsrStatusDescriptionSchema = Schema.String.annotate({
  description: 'ASR error message.',
  jsonSchemaExamples: [''],
})

export type AsrStatusDescriptionSchema = Schema.Schema.Type<typeof AsrStatusDescriptionSchema>

export const CallEndDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description: 'Date of the end of the call.',
  jsonSchemaExamples: ['2019-06-28T15:30:00+0000'],
})

export type CallEndDateSchema = Schema.Schema.Type<typeof CallEndDateSchema>

export const CallStartDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description: 'Date of the start of the call.',
  jsonSchemaExamples: ['2019-06-28T15:30:00+0000'],
})

export type CallStartDateSchema = Schema.Schema.Type<typeof CallStartDateSchema>

export const CdrIdSchema = Schema.String.annotate({
  description: 'Id of the related CDR.',
  jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
})

export type CdrIdSchema = Schema.Schema.Type<typeof CdrIdSchema>

export const ConcatenatedSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({
  description: 'Whether the SMS was split up into multiple parts (due to its length).',
  jsonSchemaExamples: ['true'],
})

export type ConcatenatedSchema = Schema.Schema.Type<typeof ConcatenatedSchema>

export const ConversationUserIdSchema = Schema.String.annotate({
  description: 'User id in the conversation.',
  jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
})

export type ConversationUserIdSchema = Schema.Schema.Type<typeof ConversationUserIdSchema>

export const ConversationsResponseCreateReportSchema = (() => {
  const M0 = ReportResponseCreateReportSchema
  const M1 = ConversationsFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Conversations' })

export type ConversationsResponseCreateReportSchema = Schema.Schema.Type<
  typeof ConversationsResponseCreateReportSchema
>

export const ConversationsResponseGetReportSchema = (() => {
  const M0 = ReportResponseSchema
  const M1 = ConversationsFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Conversations' })

export type ConversationsResponseGetReportSchema = Schema.Schema.Type<
  typeof ConversationsResponseGetReportSchema
>

export const CountrySchema = Schema.String.annotate({
  description: 'Country where the request was sent.',
  jsonSchemaExamples: ['FR'],
})

export type CountrySchema = Schema.Schema.Type<typeof CountrySchema>

export const CountryNameSchema = Schema.String.annotate({
  description: 'Country name where the request was sent.',
  jsonSchemaExamples: ['France'],
})

export type CountryNameSchema = Schema.Schema.Type<typeof CountryNameSchema>

export const CreationDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description: 'Date the event was created.',
  jsonSchemaExamples: ['2021-11-18T18:49:16+00:00'],
})

export type CreationDateSchema = Schema.Schema.Type<typeof CreationDateSchema>

export const CurrencySchema = Schema.String.annotate({
  description: 'Currency of the price of the request.',
  jsonSchemaExamples: ['EUR'],
})

export type CurrencySchema = Schema.Schema.Type<typeof CurrencySchema>

export const DurationSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Duration of the call in seconds.',
  jsonSchemaExamples: ['42'],
})

export type DurationSchema = Schema.Schema.Type<typeof DurationSchema>

export const PriceSchema = Schema.Number.annotate({
  description: 'Price of the request.',
  jsonSchemaExamples: ['0.042'],
})

export type PriceSchema = Schema.Schema.Type<typeof PriceSchema>

export const TotalPriceSchema = Schema.Number.annotate({
  description: 'Total price of the request.',
  jsonSchemaExamples: ['0.042'],
})

export type TotalPriceSchema = Schema.Schema.Type<typeof TotalPriceSchema>

export const CsvAsrSchema = Schema.Struct({
  account_id: Schema.optionalKey(AccountIdSchema),
  call_date_start: Schema.optionalKey(CallStartDateSchema),
  call_id: Schema.optionalKey(RequestIdSchema),
  currency: Schema.optionalKey(CurrencySchema),
  date_end: Schema.optionalKey(CallEndDateSchema),
  date_start: Schema.optionalKey(CallStartDateSchema),
  direction: Schema.optionalKey(DirectionSchema),
  duration: Schema.optionalKey(DurationSchema),
  from: Schema.optionalKey(FromSchema),
  price: Schema.optionalKey(PriceSchema),
  status: Schema.optionalKey(AsrStatusSchema),
  status_description: Schema.optionalKey(AsrStatusDescriptionSchema),
  to: Schema.optionalKey(ToSchema),
  total_price: Schema.optionalKey(TotalPriceSchema),
}).annotate({ description: 'ASR' })

export type CsvAsrSchema = Schema.Schema.Type<typeof CsvAsrSchema>

export const CsvConversationsSchema = Schema.Struct({
  account_id: Schema.optionalKey(AccountIdSchema),
  application_id: Schema.optionalKey(ApplicationIdSchema),
  client_ref: Schema.optionalKey(ClientRefSchema),
  conversation_id: Schema.optionalKey(ConversationIdSchema),
  creation_date: Schema.optionalKey(CreationDateSchema),
  currency: Schema.optionalKey(CurrencySchema),
  id: Schema.optionalKey(CdrIdSchema),
  price: Schema.optionalKey(PriceSchema),
  request_id: Schema.optionalKey(RequestIdSchema),
  total_price: Schema.optionalKey(TotalPriceSchema),
  user_id: Schema.optionalKey(ConversationUserIdSchema),
}).annotate({ description: 'Conversations' })

export type CsvConversationsSchema = Schema.Schema.Type<typeof CsvConversationsSchema>

export const IpVoiceLegIdSchema = Schema.String.annotate({
  description: 'Id of the call leg.',
  jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
})

export type IpVoiceLegIdSchema = Schema.Schema.Type<typeof IpVoiceLegIdSchema>

export const IpVoiceStatusSchema = Schema.String.annotate({
  description: 'Status of the termination of the In-App call.',
  jsonSchemaExamples: ['200'],
})

export type IpVoiceStatusSchema = Schema.Schema.Type<typeof IpVoiceStatusSchema>

export const CsvInAppVoiceSchema = Schema.Struct({
  account_id: Schema.optionalKey(AccountIdSchema),
  application_id: Schema.optionalKey(ApplicationIdSchema),
  client_ref: Schema.optionalKey(ClientRefSchema),
  conversation_id: Schema.optionalKey(ConversationIdSchema),
  currency: Schema.optionalKey(CurrencySchema),
  date_end: Schema.optionalKey(CallEndDateSchema),
  date_start: Schema.optionalKey(CallStartDateSchema),
  duration: Schema.optionalKey(DurationSchema),
  id: Schema.optionalKey(CdrIdSchema),
  leg_id: Schema.optionalKey(IpVoiceLegIdSchema),
  price: Schema.optionalKey(PriceSchema),
  request_id: Schema.optionalKey(RequestIdSchema),
  status: Schema.optionalKey(IpVoiceStatusSchema),
  total_price: Schema.optionalKey(TotalPriceSchema),
  user_id: Schema.optionalKey(ConversationUserIdSchema),
}).annotate({ description: 'In App Voice' })

export type CsvInAppVoiceSchema = Schema.Schema.Type<typeof CsvInAppVoiceSchema>

export const DateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description: 'Date of the request.',
  jsonSchemaExamples: ['2019-06-28T15:30:00+0000'],
})

export type DateSchema = Schema.Schema.Type<typeof DateSchema>

export const MessageBodySchema = Schema.String.annotate({
  description:
    'Body of the message sent. Only present if include_message parameter is set to true.',
  jsonSchemaExamples: ['This is a text message'],
})

export type MessageBodySchema = Schema.Schema.Type<typeof MessageBodySchema>

export const MessageIdSchema = Schema.String.annotate({
  description: 'Id of the request.',
  jsonSchemaExamples: ['0000000A'],
})

export type MessageIdSchema = Schema.Schema.Type<typeof MessageIdSchema>

export const MessagesProviderSchema = Schema.String.annotate({
  description: 'Provider of the message.',
  jsonSchemaExamples: ['whatsapp'],
})

export type MessagesProviderSchema = Schema.Schema.Type<typeof MessagesProviderSchema>

export const CsvMessagesInboundSchema = Schema.Struct({
  account_id: Schema.optionalKey(AccountIdSchema),
  currency: Schema.optionalKey(CurrencySchema),
  date_received: Schema.optionalKey(DateSchema),
  direction: Schema.optionalKey(DirectionSchema),
  from: Schema.optionalKey(FromSchema),
  message_body: Schema.optionalKey(MessageBodySchema),
  message_id: Schema.optionalKey(MessageIdSchema),
  provider: Schema.optionalKey(MessagesProviderSchema),
  to: Schema.optionalKey(ToSchema),
  total_price: Schema.optionalKey(TotalPriceSchema),
}).annotate({ description: 'Inbound Messages' })

export type CsvMessagesInboundSchema = Schema.Schema.Type<typeof CsvMessagesInboundSchema>

export const DateFinalizedSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description: 'Date when the request was finalized.',
  jsonSchemaExamples: ['2019-06-28T15:30:00+0000'],
})

export type DateFinalizedSchema = Schema.Schema.Type<typeof DateFinalizedSchema>

export const MessagesErrorCodeSchema = Schema.String.annotate({
  description: 'Error code of the message.',
  jsonSchemaExamples: ['1300'],
})

export type MessagesErrorCodeSchema = Schema.Schema.Type<typeof MessagesErrorCodeSchema>

export const LatencySchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Latency of the request in ms.',
  jsonSchemaExamples: ['42'],
})

export type LatencySchema = Schema.Schema.Type<typeof LatencySchema>

export const MessagesStatusSchema = Schema.String.annotate({
  description: 'Status of the message.',
  jsonSchemaExamples: ['submitted'],
})

export type MessagesStatusSchema = Schema.Schema.Type<typeof MessagesStatusSchema>

export const CsvMessagesOutboundSchema = Schema.Struct({
  account_id: Schema.optionalKey(AccountIdSchema),
  client_ref: Schema.optionalKey(ClientRefSchema),
  country: Schema.optionalKey(CountrySchema),
  country_name: Schema.optionalKey(CountryNameSchema),
  currency: Schema.optionalKey(CurrencySchema),
  date_finalized: Schema.optionalKey(DateFinalizedSchema),
  date_received: Schema.optionalKey(DateSchema),
  direction: Schema.optionalKey(DirectionSchema),
  error_code: Schema.optionalKey(MessagesErrorCodeSchema),
  from: Schema.optionalKey(FromSchema),
  latency: Schema.optionalKey(LatencySchema),
  message_body: Schema.optionalKey(MessageBodySchema),
  message_id: Schema.optionalKey(MessageIdSchema),
  provider: Schema.optionalKey(MessagesProviderSchema),
  status: Schema.optionalKey(MessagesStatusSchema),
  to: Schema.optionalKey(ToSchema),
  total_price: Schema.optionalKey(TotalPriceSchema),
}).annotate({ description: 'Outbound Messages' })

export type CsvMessagesOutboundSchema = Schema.Schema.Type<typeof CsvMessagesOutboundSchema>

export const NiCountrySchema = Schema.String.annotate({
  description: 'Country of the looked up number.',
  jsonSchemaExamples: ['mobile'],
})

export type NiCountrySchema = Schema.Schema.Type<typeof NiCountrySchema>

export const NiCountryNameSchema = Schema.String.annotate({
  description: 'Country name of the looked up number.',
  jsonSchemaExamples: ['mobile'],
})

export type NiCountryNameSchema = Schema.Schema.Type<typeof NiCountryNameSchema>

export const NiFirstNameSchema = Schema.String.annotate({
  description: 'First name of the owner of the looked up number.',
  jsonSchemaExamples: ['valid'],
})

export type NiFirstNameSchema = Schema.Schema.Type<typeof NiFirstNameSchema>

export const NiLastNameSchema = Schema.String.annotate({
  description: 'Last name of the owner of the looked up number.',
  jsonSchemaExamples: ['valid'],
})

export type NiLastNameSchema = Schema.Schema.Type<typeof NiLastNameSchema>

export const NiNetworkSchema = Schema.String.annotate({
  description: 'Network of the looked up number.',
  jsonSchemaExamples: ['23415'],
})

export type NiNetworkSchema = Schema.Schema.Type<typeof NiNetworkSchema>

export const NiNetworkNameSchema = Schema.String.annotate({
  description: 'Network name of the looked up number.',
  jsonSchemaExamples: ['Vodafone Limited'],
})

export type NiNetworkNameSchema = Schema.Schema.Type<typeof NiNetworkNameSchema>

export const NiNetworkTypeSchema = Schema.String.annotate({
  description: 'Network type of the looked up number.',
  jsonSchemaExamples: ['mobile'],
})

export type NiNetworkTypeSchema = Schema.Schema.Type<typeof NiNetworkTypeSchema>

export const NiNumberSchema = Schema.String.annotate({
  description: 'Number looked up for this request.',
  jsonSchemaExamples: ['HLR-LOOKUP'],
})

export type NiNumberSchema = Schema.Schema.Type<typeof NiNumberSchema>

export const NiPortedSchema = Schema.String.annotate({
  description: 'Is the looked up number ported.',
  jsonSchemaExamples: ['ported'],
})

export type NiPortedSchema = Schema.Schema.Type<typeof NiPortedSchema>

export const NiProductTypeSchema = Schema.String.annotate({
  description: 'Type of Number Insight request.',
  jsonSchemaExamples: ['HLR-LOOKUP'],
})

export type NiProductTypeSchema = Schema.Schema.Type<typeof NiProductTypeSchema>

export const NiReachableSchema = Schema.String.annotate({
  description: 'Is the looked up number reachable.',
  jsonSchemaExamples: ['reachable'],
})

export type NiReachableSchema = Schema.Schema.Type<typeof NiReachableSchema>

export const NiResponseCodeSchema = Schema.String.annotate({
  description: 'Response code of the Number Insight request.',
  jsonSchemaExamples: ['0'],
})

export type NiResponseCodeSchema = Schema.Schema.Type<typeof NiResponseCodeSchema>

export const NiStatusSchema = Schema.String.annotate({
  description: 'Status of the Number Insight request.',
  jsonSchemaExamples: ['Success'],
})

export type NiStatusSchema = Schema.Schema.Type<typeof NiStatusSchema>

export const NiValidSchema = Schema.String.annotate({
  description: 'Is the looked up number valid.',
  jsonSchemaExamples: ['valid'],
})

export type NiValidSchema = Schema.Schema.Type<typeof NiValidSchema>

export const CsvNiSchema = Schema.Struct({
  account_id: Schema.optionalKey(AccountIdSchema),
  country: Schema.optionalKey(NiCountrySchema),
  country_name: Schema.optionalKey(NiCountryNameSchema),
  currency: Schema.optionalKey(CurrencySchema),
  date_received: Schema.optionalKey(DateSchema),
  first_name: Schema.optionalKey(NiFirstNameSchema),
  last_name: Schema.optionalKey(NiLastNameSchema),
  network: Schema.optionalKey(NiNetworkSchema),
  network_name: Schema.optionalKey(NiNetworkNameSchema),
  network_type: Schema.optionalKey(NiNetworkTypeSchema),
  number: Schema.optionalKey(NiNumberSchema),
  ported: Schema.optionalKey(NiPortedSchema),
  product_type: Schema.optionalKey(NiProductTypeSchema),
  reachable: Schema.optionalKey(NiReachableSchema),
  request_id: Schema.optionalKey(RequestIdSchema),
  response_code: Schema.optionalKey(NiResponseCodeSchema),
  status: Schema.optionalKey(NiStatusSchema),
  total_price: Schema.optionalKey(TotalPriceSchema),
  valid: Schema.optionalKey(NiValidSchema),
}).annotate({ description: 'Number Insight' })

export type CsvNiSchema = Schema.Schema.Type<typeof CsvNiSchema>

export const NetworkNameSchema = Schema.String.annotate({
  description: 'Name of the network used to send the request.',
  jsonSchemaExamples: ['Vodafone Limited'],
})

export type NetworkNameSchema = Schema.Schema.Type<typeof NetworkNameSchema>

export const CsvSmsInboundSchema = Schema.Struct({
  account_id: Schema.optionalKey(AccountIdSchema),
  country: Schema.optionalKey(CountrySchema),
  country_name: Schema.optionalKey(CountryNameSchema),
  currency: Schema.optionalKey(CurrencySchema),
  date_received: Schema.optionalKey(DateSchema),
  direction: Schema.optionalKey(DirectionSchema),
  from: Schema.optionalKey(FromSchema),
  message_body: Schema.optionalKey(MessageBodySchema),
  message_id: Schema.optionalKey(MessageIdSchema),
  network: Schema.optionalKey(NetworkSchema),
  network_name: Schema.optionalKey(NetworkNameSchema),
  to: Schema.optionalKey(ToSchema),
  total_price: Schema.optionalKey(PriceSchema),
}).annotate({ description: 'Inbound SMS' })

export type CsvSmsInboundSchema = Schema.Schema.Type<typeof CsvSmsInboundSchema>

export const ErrorCodeSchema = Schema.String.annotate({
  description: 'Error code of the request.',
  jsonSchemaExamples: ['0'],
})

export type ErrorCodeSchema = Schema.Schema.Type<typeof ErrorCodeSchema>

export const ErrorCodeDescriptionSchema = Schema.String.annotate({
  description: 'Description of the error code of the request.',
  jsonSchemaExamples: ['Delivered'],
})

export type ErrorCodeDescriptionSchema = Schema.Schema.Type<typeof ErrorCodeDescriptionSchema>

export const CsvSmsOutboundSchema = Schema.Struct({
  account_id: Schema.optionalKey(AccountIdSchema),
  client_ref: Schema.optionalKey(ClientRefSchema),
  country: Schema.optionalKey(CountrySchema),
  country_name: Schema.optionalKey(CountryNameSchema),
  currency: Schema.optionalKey(CurrencySchema),
  date_finalized: Schema.optionalKey(DateFinalizedSchema),
  date_received: Schema.optionalKey(DateSchema),
  direction: Schema.optionalKey(DirectionSchema),
  error_code: Schema.optionalKey(ErrorCodeSchema),
  error_code_description: Schema.optionalKey(ErrorCodeDescriptionSchema),
  from: Schema.optionalKey(FromSchema),
  latency: Schema.optionalKey(LatencySchema),
  message_body: Schema.optionalKey(MessageBodySchema),
  message_id: Schema.optionalKey(MessageIdSchema),
  network: Schema.optionalKey(NetworkSchema),
  network_name: Schema.optionalKey(NetworkNameSchema),
  status: Schema.optionalKey(SmsStatusSchema),
  to: Schema.optionalKey(ToSchema),
  total_price: Schema.optionalKey(PriceSchema),
}).annotate({ description: 'Outbound SMS' })

export type CsvSmsOutboundSchema = Schema.Schema.Type<typeof CsvSmsOutboundSchema>

export const EstimatedPriceSchema = Schema.String.annotate({
  description: 'Estimated price of the verify request.',
  jsonSchemaExamples: ['0.042'],
})

export type EstimatedPriceSchema = Schema.Schema.Type<typeof EstimatedPriceSchema>

export const FirstEventDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description: 'Date of the first verify event.',
  jsonSchemaExamples: ['2019-06-28T15:30:00+0000'],
})

export type FirstEventDateSchema = Schema.Schema.Type<typeof FirstEventDateSchema>

export const LastEventDateSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
).annotate({
  description: 'Date of the last verify event.',
  jsonSchemaExamples: ['2019-06-28T15:30:00+0000'],
})

export type LastEventDateSchema = Schema.Schema.Type<typeof LastEventDateSchema>

export const LocaleSchema = Schema.String.annotate({
  description: 'Locale used for the TTS.',
  jsonSchemaExamples: ['en-gb'],
})

export type LocaleSchema = Schema.Schema.Type<typeof LocaleSchema>

export const NumberTypeSchema = Schema.String.annotate({
  description: 'Type of phone number to which requests are sent.',
  jsonSchemaExamples: ['MOBILE'],
})

export type NumberTypeSchema = Schema.Schema.Type<typeof NumberTypeSchema>

export const PricingModelSchema = Schema.String.annotate({
  description: 'Pricing model used for this request.',
  jsonSchemaExamples: ['0'],
})

export type PricingModelSchema = Schema.Schema.Type<typeof PricingModelSchema>

export const SmsEventCountSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Number of sms sent for this verify request.',
  jsonSchemaExamples: ['1'],
})

export type SmsEventCountSchema = Schema.Schema.Type<typeof SmsEventCountSchema>

export const TtsEventCountSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Number of tts sent for this verify request.',
  jsonSchemaExamples: ['1'],
})

export type TtsEventCountSchema = Schema.Schema.Type<typeof TtsEventCountSchema>

export const VerifyStatusSchema = Schema.String.annotate({
  description: 'Status of the verify request.',
  jsonSchemaExamples: ['SUCCESS'],
})

export type VerifyStatusSchema = Schema.Schema.Type<typeof VerifyStatusSchema>

export const CsvVerifySchema = Schema.Struct({
  account_id: Schema.optionalKey(AccountIdSchema),
  country: Schema.optionalKey(CountrySchema),
  country_name: Schema.optionalKey(CountryNameSchema),
  currency: Schema.optionalKey(CurrencySchema),
  date_finalized: Schema.optionalKey(DateFinalizedSchema),
  date_received: Schema.optionalKey(DateSchema),
  estimated_price: Schema.optionalKey(EstimatedPriceSchema),
  first_event_date: Schema.optionalKey(FirstEventDateSchema),
  from: Schema.optionalKey(FromSchema),
  last_event_date: Schema.optionalKey(LastEventDateSchema),
  locale: Schema.optionalKey(LocaleSchema),
  network: Schema.optionalKey(NetworkSchema),
  network_name: Schema.optionalKey(NetworkNameSchema),
  number_type: Schema.optionalKey(NumberTypeSchema),
  price: Schema.optionalKey(PriceSchema),
  pricing_model: Schema.optionalKey(PricingModelSchema),
  request_id: Schema.optionalKey(RequestIdSchema),
  sms_event_count: Schema.optionalKey(SmsEventCountSchema),
  to: Schema.optionalKey(ToSchema),
  tts_event_count: Schema.optionalKey(TtsEventCountSchema),
  verify_status: Schema.optionalKey(VerifyStatusSchema),
}).annotate({ description: 'Verify' })

export type CsvVerifySchema = Schema.Schema.Type<typeof CsvVerifySchema>

export const VoiceStatusDescriptionSchema = Schema.String.annotate({
  description: 'Description of the status of the call.',
  jsonSchemaExamples: ['The call was successful.'],
})

export type VoiceStatusDescriptionSchema = Schema.Schema.Type<typeof VoiceStatusDescriptionSchema>

export const CsvVoiceSchema = Schema.Struct({
  account_id: Schema.optionalKey(AccountIdSchema),
  call_id: Schema.optionalKey(RequestIdSchema),
  country: Schema.optionalKey(CountrySchema),
  country_name: Schema.optionalKey(CountryNameSchema),
  currency: Schema.optionalKey(CurrencySchema),
  date_end: Schema.optionalKey(CallEndDateSchema),
  date_start: Schema.optionalKey(CallStartDateSchema),
  direction: Schema.optionalKey(DirectionSchema),
  duration: Schema.optionalKey(DurationSchema),
  from: Schema.optionalKey(FromSchema),
  network: Schema.optionalKey(NetworkSchema),
  network_name: Schema.optionalKey(NetworkNameSchema),
  price: Schema.optionalKey(PriceSchema),
  status: Schema.optionalKey(VoiceStatusSchema),
  status_description: Schema.optionalKey(VoiceStatusDescriptionSchema),
  to: Schema.optionalKey(ToSchema),
  total_price: Schema.optionalKey(TotalPriceSchema),
}).annotate({ description: 'Voice Call' })

export type CsvVoiceSchema = Schema.Schema.Type<typeof CsvVoiceSchema>

export const CsvWebsocketsSchema = Schema.Struct({
  account_id: Schema.optionalKey(AccountIdSchema),
  call_id: Schema.optionalKey(RequestIdSchema),
  currency: Schema.optionalKey(CurrencySchema),
  date_end: Schema.optionalKey(CallEndDateSchema),
  date_start: Schema.optionalKey(CallStartDateSchema),
  duration: Schema.optionalKey(DurationSchema),
  price: Schema.optionalKey(PriceSchema),
  status: Schema.optionalKey(WebsocketStatusSchema),
  total_price: Schema.optionalKey(TotalPriceSchema),
}).annotate({ description: 'WebSocket Call' })

export type CsvWebsocketsSchema = Schema.Schema.Type<typeof CsvWebsocketsSchema>

export const FileIdSchema = Schema.String.annotate({
  description: 'Id of the generated report file.',
  jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
})

export type FileIdSchema = Schema.Schema.Type<typeof FileIdSchema>

export const IdsNotFoundSchema = Schema.String.annotate({
  description:
    'If you request multiple records using a comma-separated list of UUIDs, then the UUIDs of any records not found are listed in this field.',
  jsonSchemaExamples: ['7b10a0c2-1a05-11eb-bad9-38f9d331649,7b1091b8-1a05-11eb-bad9-38f9d331493'],
})

export type IdsNotFoundSchema = Schema.Schema.Type<typeof IdsNotFoundSchema>

export const InAppVoiceResponseCreateReportSchema = (() => {
  const M0 = ReportResponseCreateReportSchema
  const M1 = InAppVoiceFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'In App Voice' })

export type InAppVoiceResponseCreateReportSchema = Schema.Schema.Type<
  typeof InAppVoiceResponseCreateReportSchema
>

export const InAppVoiceResponseGetReportSchema = (() => {
  const M0 = ReportResponseSchema
  const M1 = InAppVoiceFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'In App Voice' })

export type InAppVoiceResponseGetReportSchema = Schema.Schema.Type<
  typeof InAppVoiceResponseGetReportSchema
>

export const InstanceSchema = Schema.String.annotate({
  jsonSchemaExamples: ['f94b4e56604e07e5e5ad5a7228618f81'],
})

export type InstanceSchema = Schema.Schema.Type<typeof InstanceSchema>

export const JsonSmsInboundSchema = Schema.Struct({
  account_id: Schema.optionalKey(AccountIdSchema),
  country: Schema.optionalKey(CountrySchema),
  country_name: Schema.optionalKey(CountryNameSchema),
  currency: Schema.optionalKey(CurrencySchema),
  date_received: Schema.optionalKey(DateSchema),
  direction: Schema.optionalKey(
    (() => {
      const M0 = DirectionSchema
      const M1 = Schema.Unknown.annotate({ jsonSchemaExamples: ['inbound'] })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  from: Schema.optionalKey(FromSchema),
  message_id: Schema.optionalKey(MessageIdSchema),
  network: Schema.optionalKey(NetworkSchema),
  network_name: Schema.optionalKey(NetworkNameSchema),
  to: Schema.optionalKey(ToSchema),
  total_price: Schema.optionalKey(PriceSchema),
}).annotate({ description: 'Inbound SMS' })

export type JsonSmsInboundSchema = Schema.Schema.Type<typeof JsonSmsInboundSchema>

export const JsonSmsInboundWithBodySchema = (() => {
  const M0 = JsonSmsInboundSchema
  const M1 = Schema.Struct({ message_body: Schema.optionalKey(MessageBodySchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type JsonSmsInboundWithBodySchema = Schema.Schema.Type<typeof JsonSmsInboundWithBodySchema>

export const JsonSmsOutboundSchema = Schema.Struct({
  account_id: Schema.optionalKey(AccountIdSchema),
  client_ref: Schema.optionalKey(ClientRefSchema),
  concatenated: Schema.optionalKey(ConcatenatedSchema),
  country: Schema.optionalKey(CountrySchema),
  country_name: Schema.optionalKey(CountryNameSchema),
  currency: Schema.optionalKey(CurrencySchema),
  date_finalized: Schema.optionalKey(DateFinalizedSchema),
  date_received: Schema.optionalKey(DateSchema),
  direction: Schema.optionalKey(DirectionSchema),
  error_code: Schema.optionalKey(ErrorCodeSchema),
  error_code_description: Schema.optionalKey(ErrorCodeDescriptionSchema),
  from: Schema.optionalKey(FromSchema),
  latency: Schema.optionalKey(LatencySchema),
  message_id: Schema.optionalKey(MessageIdSchema),
  network: Schema.optionalKey(NetworkSchema),
  network_name: Schema.optionalKey(NetworkNameSchema),
  status: Schema.optionalKey(SmsStatusSchema),
  to: Schema.optionalKey(ToSchema),
  total_price: Schema.optionalKey(PriceSchema),
}).annotate({ description: 'Outbound SMS' })

export type JsonSmsOutboundSchema = Schema.Schema.Type<typeof JsonSmsOutboundSchema>

export const JsonSmsOutboundWithBodySchema = (() => {
  const M0 = JsonSmsOutboundSchema
  const M1 = Schema.Struct({ message_body: Schema.optionalKey(MessageBodySchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type JsonSmsOutboundWithBodySchema = Schema.Schema.Type<typeof JsonSmsOutboundWithBodySchema>

export const MessagesResponseCreateReportSchema = (() => {
  const M0 = ReportResponseCreateReportSchema
  const M1 = MessagesFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Messages' })

export type MessagesResponseCreateReportSchema = Schema.Schema.Type<
  typeof MessagesResponseCreateReportSchema
>

export const MessagesResponseGetReportSchema = (() => {
  const M0 = ReportResponseSchema
  const M1 = MessagesFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Messages' })

export type MessagesResponseGetReportSchema = Schema.Schema.Type<
  typeof MessagesResponseGetReportSchema
>

export const NumberInsightResponseCreateReportSchema = (() => {
  const M0 = ReportResponseCreateReportSchema
  const M1 = NumberInsightFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Number Insight' })

export type NumberInsightResponseCreateReportSchema = Schema.Schema.Type<
  typeof NumberInsightResponseCreateReportSchema
>

export const NumberInsightResponseGetReportSchema = (() => {
  const M0 = ReportResponseSchema
  const M1 = NumberInsightFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Number Insight' })

export type NumberInsightResponseGetReportSchema = Schema.Schema.Type<
  typeof NumberInsightResponseGetReportSchema
>

export const ReportResponseTopLevelSchema = Schema.Struct({
  _links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(
        Schema.Struct({
          href: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'https://api.nexmo.com/v2/reports/records?product=SMS&direction=outbound&date_start=2020-03-05T13%3A00%3A00Z&date_end=2020-03-05T14%0A00%3A00Z&account_id=abcdef01',
              ],
            }),
          ),
        }),
      ),
    }),
  ),
  account_id: Schema.optionalKey(AccountIdSchema),
  currency: Schema.optionalKey(CurrencySchema),
  ids_not_found: Schema.optionalKey(IdsNotFoundSchema),
  price: Schema.optionalKey(PriceSchema),
  received_at: Schema.optionalKey(ReceiveTimeSchema),
  request_id: Schema.optionalKey(RequestIdSchema),
  request_status: Schema.optionalKey(RequestStatusSchema),
})

export type ReportResponseTopLevelSchema = Schema.Schema.Type<typeof ReportResponseTopLevelSchema>

export const SmsResponseCreateReportSchema = (() => {
  const M0 = ReportResponseCreateReportSchema
  const M1 = SmsFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'SMS' })

export type SmsResponseCreateReportSchema = Schema.Schema.Type<typeof SmsResponseCreateReportSchema>

export const SmsResponseGetReportSchema = (() => {
  const M0 = ReportResponseSchema
  const M1 = SmsFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'SMS' })

export type SmsResponseGetReportSchema = Schema.Schema.Type<typeof SmsResponseGetReportSchema>

export const VerifyApiResponseCreateReportSchema = (() => {
  const M0 = ReportResponseCreateReportSchema
  const M1 = VerifyApiFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Verify' })

export type VerifyApiResponseCreateReportSchema = Schema.Schema.Type<
  typeof VerifyApiResponseCreateReportSchema
>

export const VerifyApiResponseGetReportSchema = (() => {
  const M0 = ReportResponseSchema
  const M1 = VerifyApiFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Verify' })

export type VerifyApiResponseGetReportSchema = Schema.Schema.Type<
  typeof VerifyApiResponseGetReportSchema
>

export const VoiceCallResponseCreateReportSchema = (() => {
  const M0 = ReportResponseCreateReportSchema
  const M1 = VoiceCallFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Voice Call' })

export type VoiceCallResponseCreateReportSchema = Schema.Schema.Type<
  typeof VoiceCallResponseCreateReportSchema
>

export const VoiceCallResponseGetReportSchema = (() => {
  const M0 = ReportResponseSchema
  const M1 = VoiceCallFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'Voice Call' })

export type VoiceCallResponseGetReportSchema = Schema.Schema.Type<
  typeof VoiceCallResponseGetReportSchema
>

export const WebsocketCallResponseCreateReportSchema = (() => {
  const M0 = ReportResponseCreateReportSchema
  const M1 = WebsocketCallFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'WebSocket Call' })

export type WebsocketCallResponseCreateReportSchema = Schema.Schema.Type<
  typeof WebsocketCallResponseCreateReportSchema
>

export const WebsocketCallResponseGetReportSchema = (() => {
  const M0 = ReportResponseSchema
  const M1 = WebsocketCallFieldsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'WebSocket Call' })

export type WebsocketCallResponseGetReportSchema = Schema.Schema.Type<
  typeof WebsocketCallResponseGetReportSchema
>
