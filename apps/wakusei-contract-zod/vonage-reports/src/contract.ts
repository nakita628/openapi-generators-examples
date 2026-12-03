import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        account_id: z.string().length(8),
        status: z.string(),
        date_from: z.iso.date().exactOptional(),
        date_to: z.iso.date().exactOptional(),
      }),
    )
    .output(
      z.object({
        items_count: z
          .int()
          .meta({ description: 'The number of reports in the list.' })
          .exactOptional(),
        reports: z
          .array(
            z.union([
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
          )
          .meta({ description: 'The list of reports.' })
          .exactOptional(),
        self_link: z
          .url()
          .meta({
            description: 'URI of this search.',
            examples: ['https://api.nexmo.com/v2/reports/'],
          })
          .exactOptional(),
      }),
    ),
  postV2Reports: oc
    .route({
      method: 'POST',
      path: '/v2/reports',
      summary: 'Create an asynchronous report',
      description: 'Request a report on your account activity',
    })
    .input(
      z.xor([
        z.intersection(SMSSchema, z.object({ product: z.literal('SMS') })),
        z.intersection(VOICECALLSchema, z.object({ product: z.literal('VOICE-CALL') })),
        z.intersection(INAPPVOICESchema, z.object({ product: z.literal('IN-APP-VOICE') })),
        z.intersection(WEBSOCKETCALLSchema, z.object({ product: z.literal('WEBSOCKET-CALL') })),
        z.intersection(VERIFYAPISchema, z.object({ product: z.literal('VERIFY-API') })),
        z.intersection(NUMBERINSIGHTSchema, z.object({ product: z.literal('NUMBER-INSIGHT') })),
        z.intersection(MESSAGESSchema, z.object({ product: z.literal('MESSAGES') })),
        z.intersection(CONVERSATIONSSchema, z.object({ product: z.literal('CONVERSATIONS') })),
        z.intersection(ASRSchema, z.object({ product: z.literal('ASR') })),
      ]),
    )
    .output(
      z.xor([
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
      z.object({
        account_id: z.string().length(8),
        product: z.enum([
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
        direction: z.enum(['inbound', 'outbound']).exactOptional(),
        id: z.string().exactOptional(),
        date_start: z.iso.date().exactOptional(),
        date_end: z.iso.date().exactOptional(),
        include_message: z
          .stringbool()
          .pipe(z.union([z.literal(true), z.literal(false)]))
          .default(false)
          .exactOptional(),
        show_concatenated: z
          .stringbool()
          .pipe(z.union([z.literal(true), z.literal(false)]))
          .default(false)
          .exactOptional(),
        status: z
          .enum([
            'delivered',
            'expired',
            'failed',
            'rejected',
            'accepted',
            'buffered',
            'unknown',
            'deleted',
          ])
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.intersection(
          ReportResponseTopLevelSchema,
          z
            .object({
              direction: z
                .enum(['inbound', 'outbound'])
                .meta({
                  description:
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  examples: ['outbound'],
                })
                .exactOptional(),
              include_message: z
                .boolean()
                .meta({
                  description: 'Include the text of messages in the report.',
                  examples: ['true'],
                })
                .exactOptional(),
              items_count: z
                .int()
                .meta({ description: 'The number of returned records', examples: [1] })
                .exactOptional(),
              product: ProductSmsSchema.exactOptional(),
              records: z
                .array(JsonSmsOutboundWithBodySchema)
                .meta({ description: 'Records in JSON format' })
                .exactOptional(),
              show_concatenated: z
                .boolean()
                .meta({
                  description:
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  examples: ['false'],
                })
                .exactOptional(),
            })
            .meta({ description: 'SMS (Outbound)' }),
        ),
        z.intersection(
          ReportResponseTopLevelSchema,
          z
            .object({
              direction: z
                .enum(['inbound', 'outbound'])
                .meta({
                  description:
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  examples: ['inbound'],
                })
                .exactOptional(),
              include_message: z
                .boolean()
                .meta({
                  description: 'Include the text of messages in the report.',
                  examples: ['true'],
                })
                .exactOptional(),
              items_count: z
                .int()
                .meta({ description: 'The number of returned records', examples: [1] })
                .exactOptional(),
              product: ProductSmsSchema.exactOptional(),
              records: z
                .array(JsonSmsInboundWithBodySchema)
                .meta({ description: 'Records in JSON format' })
                .exactOptional(),
              show_concatenated: z
                .boolean()
                .meta({
                  description:
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  examples: ['false'],
                })
                .exactOptional(),
            })
            .meta({ description: 'SMS (Inbound)' }),
        ),
        z.intersection(
          ReportResponseTopLevelSchema,
          z
            .object({
              direction: DirectionSchema.exactOptional(),
              items_count: z
                .int()
                .meta({ description: 'The number of returned records', examples: [1] })
                .exactOptional(),
              product: ProductVoiceSchema.exactOptional(),
              records: z
                .array(CsvVoiceSchema)
                .meta({ description: 'Records in JSON format' })
                .exactOptional(),
            })
            .meta({ description: 'Voice Call' }),
        ),
        z.intersection(
          ReportResponseTopLevelSchema,
          z
            .object({
              items_count: z
                .int()
                .meta({ description: 'The number of returned records', examples: [1] })
                .exactOptional(),
              product: ProductInAppVoiceSchema.exactOptional(),
              records: z
                .array(CsvInAppVoiceSchema)
                .meta({ description: 'Records in JSON format' })
                .exactOptional(),
            })
            .meta({ description: 'In App Voice' }),
        ),
        z.intersection(
          ReportResponseTopLevelSchema,
          z
            .object({
              items_count: z
                .int()
                .meta({ description: 'The number of returned records', examples: [1] })
                .exactOptional(),
              product: ProductWebsocketSchema.exactOptional(),
              records: z
                .array(CsvWebsocketsSchema)
                .meta({ description: 'Records in JSON format' })
                .exactOptional(),
            })
            .meta({ description: 'WebSocket Call' }),
        ),
        z.intersection(
          ReportResponseTopLevelSchema,
          z
            .object({
              items_count: z
                .int()
                .meta({ description: 'The number of returned records', examples: [1] })
                .exactOptional(),
              product: ProductVerifySchema.exactOptional(),
              records: z
                .array(CsvVerifySchema)
                .meta({ description: 'Records in JSON format' })
                .exactOptional(),
            })
            .meta({ description: 'Verify' }),
        ),
        z.intersection(
          ReportResponseTopLevelSchema,
          z
            .object({
              items_count: z
                .int()
                .meta({ description: 'The number of returned records', examples: [1] })
                .exactOptional(),
              product: ProductNiSchema.exactOptional(),
              records: z
                .array(CsvNiSchema)
                .meta({ description: 'Records in JSON format' })
                .exactOptional(),
            })
            .meta({ description: 'Number Insight' }),
        ),
        z.intersection(
          ReportResponseTopLevelSchema,
          z
            .object({
              direction: z
                .enum(['inbound', 'outbound'])
                .meta({
                  description:
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  examples: ['outbound'],
                })
                .exactOptional(),
              include_message: z
                .boolean()
                .meta({
                  description: 'Include the text of messages in the report.',
                  examples: ['true'],
                })
                .exactOptional(),
              items_count: z
                .int()
                .meta({ description: 'The number of returned records', examples: [1] })
                .exactOptional(),
              product: ProductMessagesSchema.exactOptional(),
              records: z
                .array(CsvMessagesOutboundSchema)
                .meta({ description: 'Records in JSON format' })
                .exactOptional(),
              show_concatenated: z
                .boolean()
                .meta({
                  description:
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  examples: ['true'],
                })
                .exactOptional(),
            })
            .meta({ description: 'Messages (Outbound)' }),
        ),
        z.intersection(
          ReportResponseTopLevelSchema,
          z
            .object({
              direction: z
                .enum(['inbound', 'outbound'])
                .meta({
                  description:
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  examples: ['inbound'],
                })
                .exactOptional(),
              include_message: z
                .boolean()
                .meta({
                  description: 'Include the text of messages in the report.',
                  examples: ['true'],
                })
                .exactOptional(),
              items_count: z
                .int()
                .meta({ description: 'The number of returned records', examples: [1] })
                .exactOptional(),
              product: ProductMessagesSchema.exactOptional(),
              records: z
                .array(CsvMessagesInboundSchema)
                .meta({ description: 'Records in JSON format' })
                .exactOptional(),
              show_concatenated: z
                .boolean()
                .meta({
                  description:
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  examples: ['true'],
                })
                .exactOptional(),
            })
            .meta({ description: 'Messages (Inbound)' }),
        ),
        z.intersection(
          ReportResponseTopLevelSchema,
          z
            .object({
              items_count: z
                .int()
                .meta({ description: 'The number of returned records', examples: [1] })
                .exactOptional(),
              product: ProductAsrSchema.exactOptional(),
              records: z
                .array(CsvAsrSchema)
                .meta({ description: 'Records in JSON format' })
                .exactOptional(),
            })
            .meta({ description: 'ASR' }),
        ),
        z.intersection(
          ReportResponseTopLevelSchema,
          z
            .object({
              items_count: z
                .int()
                .meta({ description: 'The number of returned records', examples: [1] })
                .exactOptional(),
              product: ProductConversationsSchema.exactOptional(),
              records: z
                .array(CsvConversationsSchema)
                .meta({ description: 'Records in JSON format' })
                .exactOptional(),
            })
            .meta({ description: 'Conversations' }),
        ),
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
      z.object({
        report_id: z.string().meta({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
      }),
    )
    .output(
      z.xor([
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
      z.object({
        report_id: z.string().meta({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
      }),
    )
    .output(
      z.xor([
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
      z.object({
        file_id: z.string().meta({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
      }),
    ),
}
