import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        account_id: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        status: type('string'),
        'date_from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'date_to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(
      type({
        'items_count?': type('number.integer').describe('The number of reports in the list.'),
        'reports?': type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(SmsResponseGetReportSchema).or(VoiceCallResponseGetReportSchema),
                      ).or(InAppVoiceResponseGetReportSchema),
                    ).or(WebsocketCallResponseGetReportSchema),
                  ).or(VerifyApiResponseGetReportSchema),
                ).or(NumberInsightResponseGetReportSchema),
              ).or(MessagesResponseGetReportSchema),
            ).or(ConversationsResponseGetReportSchema),
          ).or(AsrResponseGetReportSchema),
        )
          .array()
          .describe('The list of reports.'),
        'self_link?': type('string.url').describe('URI of this search.'),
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
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(type(SMSSchema).and({ product: "'SMS'" })).or(
                      type(VOICECALLSchema).and({ product: "'VOICE-CALL'" }),
                    ),
                  ).or(type(INAPPVOICESchema).and({ product: "'IN-APP-VOICE'" })),
                ).or(type(WEBSOCKETCALLSchema).and({ product: "'WEBSOCKET-CALL'" })),
              ).or(type(VERIFYAPISchema).and({ product: "'VERIFY-API'" })),
            ).or(type(NUMBERINSIGHTSchema).and({ product: "'NUMBER-INSIGHT'" })),
          ).or(type(MESSAGESSchema).and({ product: "'MESSAGES'" })),
        ).or(type(CONVERSATIONSSchema).and({ product: "'CONVERSATIONS'" })),
      ).or(type(ASRSchema).and({ product: "'ASR'" })),
    )
    .output(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(SmsResponseCreateReportSchema).or(VoiceCallResponseCreateReportSchema),
                  ).or(InAppVoiceResponseCreateReportSchema),
                ).or(WebsocketCallResponseCreateReportSchema),
              ).or(VerifyApiResponseCreateReportSchema),
            ).or(NumberInsightResponseCreateReportSchema),
          ).or(MessagesResponseCreateReportSchema),
        ).or(ConversationsResponseCreateReportSchema),
      ).or(AsrResponseCreateReportSchema),
    ),
  getV2ReportsRecords: oc
    .route({
      method: 'GET',
      path: '/v2/reports/records',
      summary: 'Load records synchronously',
      description: 'Fetch usage data synchronously',
    })
    .input(
      type({
        account_id: type('string').narrow(
          (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
        ),
        product: type(
          "'SMS' | 'VOICE-CALL' | 'VOICE-FAILED' | 'IN-APP-VOICE' | 'WEBSOCKET-CALL' | 'VERIFY-API' | 'NUMBER-INSIGHT' | 'MESSAGES' | 'ASR' | 'CONVERSATIONS' | 'REPORTS-USAGE'",
        ),
        'direction?': type("'inbound' | 'outbound'"),
        'id?': type('string'),
        'date_start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'date_end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'include_message?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true | false'),
        'show_concatenated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true | false'),
        'status?': type(
          "'delivered' | 'expired' | 'failed' | 'rejected' | 'accepted' | 'buffered' | 'unknown' | 'deleted'",
        ),
      }),
    )
    .output(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(ReportResponseTopLevelSchema).and(
                            type({
                              'direction?': type("'inbound' | 'outbound'").describe(
                                'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                              ),
                              'include_message?': type('boolean').describe(
                                'Include the text of messages in the report.',
                              ),
                              'items_count?': type('number.integer').describe(
                                'The number of returned records',
                              ),
                              'product?': ProductSmsSchema,
                              'records?': type(JsonSmsOutboundWithBodySchema)
                                .array()
                                .describe('Records in JSON format'),
                              'show_concatenated?': type('boolean').describe(
                                'Indicates whether the SMS was split up into multiple parts (due to its length).',
                              ),
                            }).describe('SMS (Outbound)'),
                          ),
                        ).or(
                          type(ReportResponseTopLevelSchema).and(
                            type({
                              'direction?': type("'inbound' | 'outbound'").describe(
                                'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                              ),
                              'include_message?': type('boolean').describe(
                                'Include the text of messages in the report.',
                              ),
                              'items_count?': type('number.integer').describe(
                                'The number of returned records',
                              ),
                              'product?': ProductSmsSchema,
                              'records?': type(JsonSmsInboundWithBodySchema)
                                .array()
                                .describe('Records in JSON format'),
                              'show_concatenated?': type('boolean').describe(
                                'Indicates whether the SMS was split up into multiple parts (due to its length).',
                              ),
                            }).describe('SMS (Inbound)'),
                          ),
                        ),
                      ).or(
                        type(ReportResponseTopLevelSchema).and(
                          type({
                            'direction?': DirectionSchema,
                            'items_count?': type('number.integer').describe(
                              'The number of returned records',
                            ),
                            'product?': ProductVoiceSchema,
                            'records?': type(CsvVoiceSchema)
                              .array()
                              .describe('Records in JSON format'),
                          }).describe('Voice Call'),
                        ),
                      ),
                    ).or(
                      type(ReportResponseTopLevelSchema).and(
                        type({
                          'items_count?': type('number.integer').describe(
                            'The number of returned records',
                          ),
                          'product?': ProductInAppVoiceSchema,
                          'records?': type(CsvInAppVoiceSchema)
                            .array()
                            .describe('Records in JSON format'),
                        }).describe('In App Voice'),
                      ),
                    ),
                  ).or(
                    type(ReportResponseTopLevelSchema).and(
                      type({
                        'items_count?': type('number.integer').describe(
                          'The number of returned records',
                        ),
                        'product?': ProductWebsocketSchema,
                        'records?': type(CsvWebsocketsSchema)
                          .array()
                          .describe('Records in JSON format'),
                      }).describe('WebSocket Call'),
                    ),
                  ),
                ).or(
                  type(ReportResponseTopLevelSchema).and(
                    type({
                      'items_count?': type('number.integer').describe(
                        'The number of returned records',
                      ),
                      'product?': ProductVerifySchema,
                      'records?': type(CsvVerifySchema).array().describe('Records in JSON format'),
                    }).describe('Verify'),
                  ),
                ),
              ).or(
                type(ReportResponseTopLevelSchema).and(
                  type({
                    'items_count?': type('number.integer').describe(
                      'The number of returned records',
                    ),
                    'product?': ProductNiSchema,
                    'records?': type(CsvNiSchema).array().describe('Records in JSON format'),
                  }).describe('Number Insight'),
                ),
              ),
            ).or(
              type(ReportResponseTopLevelSchema).and(
                type({
                  'direction?': type("'inbound' | 'outbound'").describe(
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  ),
                  'include_message?': type('boolean').describe(
                    'Include the text of messages in the report.',
                  ),
                  'items_count?': type('number.integer').describe('The number of returned records'),
                  'product?': ProductMessagesSchema,
                  'records?': type(CsvMessagesOutboundSchema)
                    .array()
                    .describe('Records in JSON format'),
                  'show_concatenated?': type('boolean').describe(
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  ),
                }).describe('Messages (Outbound)'),
              ),
            ),
          ).or(
            type(ReportResponseTopLevelSchema).and(
              type({
                'direction?': type("'inbound' | 'outbound'").describe(
                  'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                ),
                'include_message?': type('boolean').describe(
                  'Include the text of messages in the report.',
                ),
                'items_count?': type('number.integer').describe('The number of returned records'),
                'product?': ProductMessagesSchema,
                'records?': type(CsvMessagesInboundSchema)
                  .array()
                  .describe('Records in JSON format'),
                'show_concatenated?': type('boolean').describe(
                  'Indicates whether the SMS was split up into multiple parts (due to its length).',
                ),
              }).describe('Messages (Inbound)'),
            ),
          ),
        ).or(
          type(ReportResponseTopLevelSchema).and(
            type({
              'items_count?': type('number.integer').describe('The number of returned records'),
              'product?': ProductAsrSchema,
              'records?': type(CsvAsrSchema).array().describe('Records in JSON format'),
            }).describe('ASR'),
          ),
        ),
      ).or(
        type(ReportResponseTopLevelSchema).and(
          type({
            'items_count?': type('number.integer').describe('The number of returned records'),
            'product?': ProductConversationsSchema,
            'records?': type(CsvConversationsSchema).array().describe('Records in JSON format'),
          }).describe('Conversations'),
        ),
      ),
    ),
  getV2ReportsReportId: oc
    .route({
      method: 'GET',
      path: '/v2/reports/{report_id}',
      summary: 'Get status of report',
      description: 'Retrieve status and metadata about a requested report.',
    })
    .input(type({ report_id: type('string') }))
    .output(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type(SmsResponseGetReportSchema).or(VoiceCallResponseGetReportSchema)).or(
                    InAppVoiceResponseGetReportSchema,
                  ),
                ).or(WebsocketCallResponseGetReportSchema),
              ).or(VerifyApiResponseGetReportSchema),
            ).or(NumberInsightResponseGetReportSchema),
          ).or(MessagesResponseGetReportSchema),
        ).or(ConversationsResponseGetReportSchema),
      ).or(AsrResponseGetReportSchema),
    ),
  deleteV2ReportsReportId: oc
    .route({
      method: 'DELETE',
      path: '/v2/reports/{report_id}',
      summary: 'Cancel the execution of a report',
      description: 'Cancel the execution of a pending or processing report.',
    })
    .input(type({ report_id: type('string') }))
    .output(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type(SmsResponseGetReportSchema).or(VoiceCallResponseGetReportSchema)).or(
                    InAppVoiceResponseGetReportSchema,
                  ),
                ).or(WebsocketCallResponseGetReportSchema),
              ).or(VerifyApiResponseGetReportSchema),
            ).or(NumberInsightResponseGetReportSchema),
          ).or(MessagesResponseGetReportSchema),
        ).or(ConversationsResponseGetReportSchema),
      ).or(AsrResponseGetReportSchema),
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
    .input(type({ file_id: type('string') })),
}
