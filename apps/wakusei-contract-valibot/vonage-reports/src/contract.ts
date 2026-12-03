import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  getV2Reports: oc
    .route({
      method: 'GET',
      path: '/v2/reports',
      summary: 'List reports',
      description: 'List reports created by the specified account based on filtered provided.',
    })
    .input(
      v.object({
        account_id: v.pipe(v.string(), v.codePoints(8)),
        status: v.string(),
        date_from: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        date_to: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          items_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of reports in the list.'),
          ),
          reports: v.pipe(
            v.array(
              v.union([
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
            v.description('The list of reports.'),
          ),
          self_link: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('URI of this search.'),
            v.metadata({ examples: ['https://api.nexmo.com/v2/reports/'] }),
          ),
        }),
      ),
    ),
  postV2Reports: oc
    .route({
      method: 'POST',
      path: '/v2/reports',
      summary: 'Create an asynchronous report',
      description: 'Request a report on your account activity',
    })
    .input(
      v.union([
        v.intersect([SMSSchema, v.object({ product: v.literal('SMS') })]),
        v.intersect([VOICECALLSchema, v.object({ product: v.literal('VOICE-CALL') })]),
        v.intersect([INAPPVOICESchema, v.object({ product: v.literal('IN-APP-VOICE') })]),
        v.intersect([WEBSOCKETCALLSchema, v.object({ product: v.literal('WEBSOCKET-CALL') })]),
        v.intersect([VERIFYAPISchema, v.object({ product: v.literal('VERIFY-API') })]),
        v.intersect([NUMBERINSIGHTSchema, v.object({ product: v.literal('NUMBER-INSIGHT') })]),
        v.intersect([MESSAGESSchema, v.object({ product: v.literal('MESSAGES') })]),
        v.intersect([CONVERSATIONSSchema, v.object({ product: v.literal('CONVERSATIONS') })]),
        v.intersect([ASRSchema, v.object({ product: v.literal('ASR') })]),
      ]),
    )
    .output(
      v.union([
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
  getV2ReportsRecords: oc
    .route({
      method: 'GET',
      path: '/v2/reports/records',
      summary: 'Load records synchronously',
      description: 'Fetch usage data synchronously',
    })
    .input(
      v.object({
        account_id: v.pipe(v.string(), v.codePoints(8)),
        product: v.picklist([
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
        direction: v.optional(v.picklist(['inbound', 'outbound'])),
        id: v.optional(v.string()),
        date_start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        date_end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        include_message: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              v.union([v.literal(true), v.literal(false)]),
            ),
            'false',
          ),
        ),
        show_concatenated: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              v.union([v.literal(true), v.literal(false)]),
            ),
            'false',
          ),
        ),
        status: v.optional(
          v.picklist([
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
    )
    .output(
      v.union([
        v.intersect([
          ReportResponseTopLevelSchema,
          v.pipe(
            v.partial(
              v.object({
                direction: v.pipe(
                  v.picklist(['inbound', 'outbound']),
                  v.description(
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  ),
                  v.metadata({ examples: ['outbound'] }),
                ),
                include_message: v.pipe(
                  v.boolean(),
                  v.description('Include the text of messages in the report.'),
                  v.metadata({ examples: ['true'] }),
                ),
                items_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of returned records'),
                  v.metadata({ examples: [1] }),
                ),
                product: ProductSmsSchema,
                records: v.pipe(
                  v.array(JsonSmsOutboundWithBodySchema),
                  v.description('Records in JSON format'),
                ),
                show_concatenated: v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  ),
                  v.metadata({ examples: ['false'] }),
                ),
              }),
            ),
            v.description('SMS (Outbound)'),
          ),
        ]),
        v.intersect([
          ReportResponseTopLevelSchema,
          v.pipe(
            v.partial(
              v.object({
                direction: v.pipe(
                  v.picklist(['inbound', 'outbound']),
                  v.description(
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  ),
                  v.metadata({ examples: ['inbound'] }),
                ),
                include_message: v.pipe(
                  v.boolean(),
                  v.description('Include the text of messages in the report.'),
                  v.metadata({ examples: ['true'] }),
                ),
                items_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of returned records'),
                  v.metadata({ examples: [1] }),
                ),
                product: ProductSmsSchema,
                records: v.pipe(
                  v.array(JsonSmsInboundWithBodySchema),
                  v.description('Records in JSON format'),
                ),
                show_concatenated: v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  ),
                  v.metadata({ examples: ['false'] }),
                ),
              }),
            ),
            v.description('SMS (Inbound)'),
          ),
        ]),
        v.intersect([
          ReportResponseTopLevelSchema,
          v.pipe(
            v.partial(
              v.object({
                direction: DirectionSchema,
                items_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of returned records'),
                  v.metadata({ examples: [1] }),
                ),
                product: ProductVoiceSchema,
                records: v.pipe(v.array(CsvVoiceSchema), v.description('Records in JSON format')),
              }),
            ),
            v.description('Voice Call'),
          ),
        ]),
        v.intersect([
          ReportResponseTopLevelSchema,
          v.pipe(
            v.partial(
              v.object({
                items_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of returned records'),
                  v.metadata({ examples: [1] }),
                ),
                product: ProductInAppVoiceSchema,
                records: v.pipe(
                  v.array(CsvInAppVoiceSchema),
                  v.description('Records in JSON format'),
                ),
              }),
            ),
            v.description('In App Voice'),
          ),
        ]),
        v.intersect([
          ReportResponseTopLevelSchema,
          v.pipe(
            v.partial(
              v.object({
                items_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of returned records'),
                  v.metadata({ examples: [1] }),
                ),
                product: ProductWebsocketSchema,
                records: v.pipe(
                  v.array(CsvWebsocketsSchema),
                  v.description('Records in JSON format'),
                ),
              }),
            ),
            v.description('WebSocket Call'),
          ),
        ]),
        v.intersect([
          ReportResponseTopLevelSchema,
          v.pipe(
            v.partial(
              v.object({
                items_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of returned records'),
                  v.metadata({ examples: [1] }),
                ),
                product: ProductVerifySchema,
                records: v.pipe(v.array(CsvVerifySchema), v.description('Records in JSON format')),
              }),
            ),
            v.description('Verify'),
          ),
        ]),
        v.intersect([
          ReportResponseTopLevelSchema,
          v.pipe(
            v.partial(
              v.object({
                items_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of returned records'),
                  v.metadata({ examples: [1] }),
                ),
                product: ProductNiSchema,
                records: v.pipe(v.array(CsvNiSchema), v.description('Records in JSON format')),
              }),
            ),
            v.description('Number Insight'),
          ),
        ]),
        v.intersect([
          ReportResponseTopLevelSchema,
          v.pipe(
            v.partial(
              v.object({
                direction: v.pipe(
                  v.picklist(['inbound', 'outbound']),
                  v.description(
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  ),
                  v.metadata({ examples: ['outbound'] }),
                ),
                include_message: v.pipe(
                  v.boolean(),
                  v.description('Include the text of messages in the report.'),
                  v.metadata({ examples: ['true'] }),
                ),
                items_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of returned records'),
                  v.metadata({ examples: [1] }),
                ),
                product: ProductMessagesSchema,
                records: v.pipe(
                  v.array(CsvMessagesOutboundSchema),
                  v.description('Records in JSON format'),
                ),
                show_concatenated: v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  ),
                  v.metadata({ examples: ['true'] }),
                ),
              }),
            ),
            v.description('Messages (Outbound)'),
          ),
        ]),
        v.intersect([
          ReportResponseTopLevelSchema,
          v.pipe(
            v.partial(
              v.object({
                direction: v.pipe(
                  v.picklist(['inbound', 'outbound']),
                  v.description(
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  ),
                  v.metadata({ examples: ['inbound'] }),
                ),
                include_message: v.pipe(
                  v.boolean(),
                  v.description('Include the text of messages in the report.'),
                  v.metadata({ examples: ['true'] }),
                ),
                items_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of returned records'),
                  v.metadata({ examples: [1] }),
                ),
                product: ProductMessagesSchema,
                records: v.pipe(
                  v.array(CsvMessagesInboundSchema),
                  v.description('Records in JSON format'),
                ),
                show_concatenated: v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  ),
                  v.metadata({ examples: ['true'] }),
                ),
              }),
            ),
            v.description('Messages (Inbound)'),
          ),
        ]),
        v.intersect([
          ReportResponseTopLevelSchema,
          v.pipe(
            v.partial(
              v.object({
                items_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of returned records'),
                  v.metadata({ examples: [1] }),
                ),
                product: ProductAsrSchema,
                records: v.pipe(v.array(CsvAsrSchema), v.description('Records in JSON format')),
              }),
            ),
            v.description('ASR'),
          ),
        ]),
        v.intersect([
          ReportResponseTopLevelSchema,
          v.pipe(
            v.partial(
              v.object({
                items_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of returned records'),
                  v.metadata({ examples: [1] }),
                ),
                product: ProductConversationsSchema,
                records: v.pipe(
                  v.array(CsvConversationsSchema),
                  v.description('Records in JSON format'),
                ),
              }),
            ),
            v.description('Conversations'),
          ),
        ]),
      ]),
    ),
  getV2ReportsReportId: oc
    .route({
      method: 'GET',
      path: '/v2/reports/{report_id}',
      summary: 'Get status of report',
      description: 'Retrieve status and metadata about a requested report.',
    })
    .input(
      v.object({
        report_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
        ),
      }),
    )
    .output(
      v.union([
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
  deleteV2ReportsReportId: oc
    .route({
      method: 'DELETE',
      path: '/v2/reports/{report_id}',
      summary: 'Cancel the execution of a report',
      description: 'Cancel the execution of a pending or processing report.',
    })
    .input(
      v.object({
        report_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
        ),
      }),
    )
    .output(
      v.union([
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
  getV3MediaFileId: oc
    .route({
      method: 'GET',
      path: '/v3/media/{file_id}',
      summary: 'Get report data',
      description:
        'Download a zipped archive of the rendered report. The file is available for download for 72 hours.<br> The zip file will be named `<PRODUCT>_<REPORT_ID>.zip`<br> The csv file in the zip archive will be named as `report_<PRODUCT>_<ACCOUNT_ID>_<DATE>.csv` the date will be formatted as `yyyyMMdd`.\n',
      successDescription: 'Zip file containing CSV files',
    })
    .input(
      v.object({
        file_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
        ),
      }),
    ),
}
