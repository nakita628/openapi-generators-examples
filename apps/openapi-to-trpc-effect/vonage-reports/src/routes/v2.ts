import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  ASRSchema,
  AsrResponseCreateReportSchema,
  AsrResponseGetReportSchema,
  CONVERSATIONSSchema,
  ConversationsResponseCreateReportSchema,
  ConversationsResponseGetReportSchema,
  CsvAsrSchema,
  CsvConversationsSchema,
  CsvInAppVoiceSchema,
  CsvMessagesInboundSchema,
  CsvMessagesOutboundSchema,
  CsvNiSchema,
  CsvVerifySchema,
  CsvVoiceSchema,
  CsvWebsocketsSchema,
  DirectionSchema,
  INAPPVOICESchema,
  InAppVoiceResponseCreateReportSchema,
  InAppVoiceResponseGetReportSchema,
  JsonSmsInboundWithBodySchema,
  JsonSmsOutboundWithBodySchema,
  MESSAGESSchema,
  MessagesResponseCreateReportSchema,
  MessagesResponseGetReportSchema,
  NUMBERINSIGHTSchema,
  NumberInsightResponseCreateReportSchema,
  NumberInsightResponseGetReportSchema,
  ProductAsrSchema,
  ProductConversationsSchema,
  ProductInAppVoiceSchema,
  ProductMessagesSchema,
  ProductNiSchema,
  ProductSmsSchema,
  ProductVerifySchema,
  ProductVoiceSchema,
  ProductWebsocketSchema,
  ReportResponseTopLevelSchema,
  SMSSchema,
  SmsResponseCreateReportSchema,
  SmsResponseGetReportSchema,
  VERIFYAPISchema,
  VOICECALLSchema,
  VerifyApiResponseCreateReportSchema,
  VerifyApiResponseGetReportSchema,
  VoiceCallResponseCreateReportSchema,
  VoiceCallResponseGetReportSchema,
  WEBSOCKETCALLSchema,
  WebsocketCallResponseCreateReportSchema,
  WebsocketCallResponseGetReportSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Reports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
          status: Schema.String,
          date_from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          date_to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of reports in the list.',
            }),
          ),
          reports: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                SmsResponseGetReportSchema,
                VoiceCallResponseGetReportSchema,
                InAppVoiceResponseGetReportSchema,
                WebsocketCallResponseGetReportSchema,
                VerifyApiResponseGetReportSchema,
                NumberInsightResponseGetReportSchema,
                MessagesResponseGetReportSchema,
                ConversationsResponseGetReportSchema,
                AsrResponseGetReportSchema,
              ]),
            ).annotate({ description: 'The list of reports.' }),
          ),
          self_link: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'URI of this search.',
              jsonSchemaExamples: ['https://api.nexmo.com/v2/reports/'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Reports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = SMSSchema
            const M1 = Schema.Struct({ product: Schema.Literal('SMS') })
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          (() => {
            const M0 = VOICECALLSchema
            const M1 = Schema.Struct({ product: Schema.Literal('VOICE-CALL') })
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          (() => {
            const M0 = INAPPVOICESchema
            const M1 = Schema.Struct({ product: Schema.Literal('IN-APP-VOICE') })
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          (() => {
            const M0 = WEBSOCKETCALLSchema
            const M1 = Schema.Struct({ product: Schema.Literal('WEBSOCKET-CALL') })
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          (() => {
            const M0 = VERIFYAPISchema
            const M1 = Schema.Struct({ product: Schema.Literal('VERIFY-API') })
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          (() => {
            const M0 = NUMBERINSIGHTSchema
            const M1 = Schema.Struct({ product: Schema.Literal('NUMBER-INSIGHT') })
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          (() => {
            const M0 = MESSAGESSchema
            const M1 = Schema.Struct({ product: Schema.Literal('MESSAGES') })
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          (() => {
            const M0 = CONVERSATIONSSchema
            const M1 = Schema.Struct({ product: Schema.Literal('CONVERSATIONS') })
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          (() => {
            const M0 = ASRSchema
            const M1 = Schema.Struct({ product: Schema.Literal('ASR') })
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
        ]),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          SmsResponseCreateReportSchema,
          VoiceCallResponseCreateReportSchema,
          InAppVoiceResponseCreateReportSchema,
          WebsocketCallResponseCreateReportSchema,
          VerifyApiResponseCreateReportSchema,
          NumberInsightResponseCreateReportSchema,
          MessagesResponseCreateReportSchema,
          ConversationsResponseCreateReportSchema,
          AsrResponseCreateReportSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ReportsRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 8, {
              expected: 'a string of 8 characters',
            }),
          ),
          product: Schema.Literals([
            'SMS',
            'VOICE-CALL',
            'VOICE-FAILED',
            'IN-APP-VOICE',
            'WEBSOCKET-CALL',
            'VERIFY-API',
            'NUMBER-INSIGHT',
            'MESSAGES',
            'ASR',
            'CONVERSATIONS',
            'REPORTS-USAGE',
          ]),
          direction: Schema.optionalKey(Schema.Literals(['inbound', 'outbound'])),
          id: Schema.optionalKey(Schema.String),
          date_start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          date_end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          include_message: Schema.Literals([true, false]).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          show_concatenated: Schema.Literals([true, false]).pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'delivered',
              'expired',
              'failed',
              'rejected',
              'accepted',
              'buffered',
              'unknown',
              'deleted',
            ]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = ReportResponseTopLevelSchema
            const M1 = Schema.Struct({
              direction: Schema.optionalKey(
                Schema.Literals(['inbound', 'outbound']).annotate({
                  description:
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  jsonSchemaExamples: ['outbound'],
                }),
              ),
              include_message: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Include the text of messages in the report.',
                  jsonSchemaExamples: ['true'],
                }),
              ),
              items_count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of returned records',
                  jsonSchemaExamples: [1],
                }),
              ),
              product: Schema.optionalKey(ProductSmsSchema),
              records: Schema.optionalKey(
                Schema.Array(JsonSmsOutboundWithBodySchema).annotate({
                  description: 'Records in JSON format',
                }),
              ),
              show_concatenated: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  jsonSchemaExamples: ['false'],
                }),
              ),
            }).annotate({ description: 'SMS (Outbound)' })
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          (() => {
            const M0 = ReportResponseTopLevelSchema
            const M1 = Schema.Struct({
              direction: Schema.optionalKey(
                Schema.Literals(['inbound', 'outbound']).annotate({
                  description:
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  jsonSchemaExamples: ['inbound'],
                }),
              ),
              include_message: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Include the text of messages in the report.',
                  jsonSchemaExamples: ['true'],
                }),
              ),
              items_count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of returned records',
                  jsonSchemaExamples: [1],
                }),
              ),
              product: Schema.optionalKey(ProductSmsSchema),
              records: Schema.optionalKey(
                Schema.Array(JsonSmsInboundWithBodySchema).annotate({
                  description: 'Records in JSON format',
                }),
              ),
              show_concatenated: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  jsonSchemaExamples: ['false'],
                }),
              ),
            }).annotate({ description: 'SMS (Inbound)' })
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          (() => {
            const M0 = ReportResponseTopLevelSchema
            const M1 = Schema.Struct({
              direction: Schema.optionalKey(DirectionSchema),
              items_count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of returned records',
                  jsonSchemaExamples: [1],
                }),
              ),
              product: Schema.optionalKey(ProductVoiceSchema),
              records: Schema.optionalKey(
                Schema.Array(CsvVoiceSchema).annotate({ description: 'Records in JSON format' }),
              ),
            }).annotate({ description: 'Voice Call' })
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          (() => {
            const M0 = ReportResponseTopLevelSchema
            const M1 = Schema.Struct({
              items_count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of returned records',
                  jsonSchemaExamples: [1],
                }),
              ),
              product: Schema.optionalKey(ProductInAppVoiceSchema),
              records: Schema.optionalKey(
                Schema.Array(CsvInAppVoiceSchema).annotate({
                  description: 'Records in JSON format',
                }),
              ),
            }).annotate({ description: 'In App Voice' })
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          (() => {
            const M0 = ReportResponseTopLevelSchema
            const M1 = Schema.Struct({
              items_count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of returned records',
                  jsonSchemaExamples: [1],
                }),
              ),
              product: Schema.optionalKey(ProductWebsocketSchema),
              records: Schema.optionalKey(
                Schema.Array(CsvWebsocketsSchema).annotate({
                  description: 'Records in JSON format',
                }),
              ),
            }).annotate({ description: 'WebSocket Call' })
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          (() => {
            const M0 = ReportResponseTopLevelSchema
            const M1 = Schema.Struct({
              items_count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of returned records',
                  jsonSchemaExamples: [1],
                }),
              ),
              product: Schema.optionalKey(ProductVerifySchema),
              records: Schema.optionalKey(
                Schema.Array(CsvVerifySchema).annotate({ description: 'Records in JSON format' }),
              ),
            }).annotate({ description: 'Verify' })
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          (() => {
            const M0 = ReportResponseTopLevelSchema
            const M1 = Schema.Struct({
              items_count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of returned records',
                  jsonSchemaExamples: [1],
                }),
              ),
              product: Schema.optionalKey(ProductNiSchema),
              records: Schema.optionalKey(
                Schema.Array(CsvNiSchema).annotate({ description: 'Records in JSON format' }),
              ),
            }).annotate({ description: 'Number Insight' })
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          (() => {
            const M0 = ReportResponseTopLevelSchema
            const M1 = Schema.Struct({
              direction: Schema.optionalKey(
                Schema.Literals(['inbound', 'outbound']).annotate({
                  description:
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  jsonSchemaExamples: ['outbound'],
                }),
              ),
              include_message: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Include the text of messages in the report.',
                  jsonSchemaExamples: ['true'],
                }),
              ),
              items_count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of returned records',
                  jsonSchemaExamples: [1],
                }),
              ),
              product: Schema.optionalKey(ProductMessagesSchema),
              records: Schema.optionalKey(
                Schema.Array(CsvMessagesOutboundSchema).annotate({
                  description: 'Records in JSON format',
                }),
              ),
              show_concatenated: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  jsonSchemaExamples: ['true'],
                }),
              ),
            }).annotate({ description: 'Messages (Outbound)' })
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          (() => {
            const M0 = ReportResponseTopLevelSchema
            const M1 = Schema.Struct({
              direction: Schema.optionalKey(
                Schema.Literals(['inbound', 'outbound']).annotate({
                  description:
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  jsonSchemaExamples: ['inbound'],
                }),
              ),
              include_message: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Include the text of messages in the report.',
                  jsonSchemaExamples: ['true'],
                }),
              ),
              items_count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of returned records',
                  jsonSchemaExamples: [1],
                }),
              ),
              product: Schema.optionalKey(ProductMessagesSchema),
              records: Schema.optionalKey(
                Schema.Array(CsvMessagesInboundSchema).annotate({
                  description: 'Records in JSON format',
                }),
              ),
              show_concatenated: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  jsonSchemaExamples: ['true'],
                }),
              ),
            }).annotate({ description: 'Messages (Inbound)' })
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          (() => {
            const M0 = ReportResponseTopLevelSchema
            const M1 = Schema.Struct({
              items_count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of returned records',
                  jsonSchemaExamples: [1],
                }),
              ),
              product: Schema.optionalKey(ProductAsrSchema),
              records: Schema.optionalKey(
                Schema.Array(CsvAsrSchema).annotate({ description: 'Records in JSON format' }),
              ),
            }).annotate({ description: 'ASR' })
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          (() => {
            const M0 = ReportResponseTopLevelSchema
            const M1 = Schema.Struct({
              items_count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The number of returned records',
                  jsonSchemaExamples: [1],
                }),
              ),
              product: Schema.optionalKey(ProductConversationsSchema),
              records: Schema.optionalKey(
                Schema.Array(CsvConversationsSchema).annotate({
                  description: 'Records in JSON format',
                }),
              ),
            }).annotate({ description: 'Conversations' })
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ReportsReportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          report_id: Schema.String.annotate({
            jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          SmsResponseGetReportSchema,
          VoiceCallResponseGetReportSchema,
          InAppVoiceResponseGetReportSchema,
          WebsocketCallResponseGetReportSchema,
          VerifyApiResponseGetReportSchema,
          NumberInsightResponseGetReportSchema,
          MessagesResponseGetReportSchema,
          ConversationsResponseGetReportSchema,
          AsrResponseGetReportSchema,
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ReportsReportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          report_id: Schema.String.annotate({
            jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          SmsResponseGetReportSchema,
          VoiceCallResponseGetReportSchema,
          InAppVoiceResponseGetReportSchema,
          WebsocketCallResponseGetReportSchema,
          VerifyApiResponseGetReportSchema,
          NumberInsightResponseGetReportSchema,
          MessagesResponseGetReportSchema,
          ConversationsResponseGetReportSchema,
          AsrResponseGetReportSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
