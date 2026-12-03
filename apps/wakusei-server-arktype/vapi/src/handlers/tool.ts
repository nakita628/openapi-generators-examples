import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ApiRequestToolSchema,
  BashToolSchema,
  CodeToolSchema,
  ComputerToolSchema,
  CreateApiRequestToolDTOSchema,
  CreateBashToolDTOSchema,
  CreateCodeToolDTOSchema,
  CreateComputerToolDTOSchema,
  CreateDtmfToolDTOSchema,
  CreateEndCallToolDTOSchema,
  CreateFunctionToolDTOSchema,
  CreateGoHighLevelCalendarAvailabilityToolDTOSchema,
  CreateGoHighLevelCalendarEventCreateToolDTOSchema,
  CreateGoHighLevelContactCreateToolDTOSchema,
  CreateGoHighLevelContactGetToolDTOSchema,
  CreateGoogleCalendarCheckAvailabilityToolDTOSchema,
  CreateGoogleCalendarCreateEventToolDTOSchema,
  CreateGoogleSheetsRowAppendToolDTOSchema,
  CreateHandoffToolDTOSchema,
  CreateMcpToolDTOSchema,
  CreateQueryToolDTOSchema,
  CreateSipRequestToolDTOSchema,
  CreateSlackSendMessageToolDTOSchema,
  CreateSmsToolDTOSchema,
  CreateTextEditorToolDTOSchema,
  CreateTransferCallToolDTOSchema,
  CreateVoicemailToolDTOSchema,
  DtmfToolSchema,
  EndCallToolSchema,
  FunctionToolSchema,
  GhlToolSchema,
  GoHighLevelCalendarAvailabilityToolSchema,
  GoHighLevelCalendarEventCreateToolSchema,
  GoHighLevelContactCreateToolSchema,
  GoHighLevelContactGetToolSchema,
  GoogleCalendarCheckAvailabilityToolSchema,
  GoogleCalendarCreateEventToolSchema,
  GoogleSheetsRowAppendToolSchema,
  HandoffToolSchema,
  KnowledgeBaseToolSchema,
  McpToolSchema,
  QueryToolSchema,
  SipRequestToolSchema,
  SlackSendMessageToolSchema,
  SmsToolSchema,
  TextEditorToolSchema,
  TransferCallToolSchema,
  VoicemailToolSchema,
} from '../components'

export const getTool = os
  .route({ method: 'GET', path: '/tool', tags: ['Tools'], summary: 'List Tools' })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1000'),
      'createdAtGt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtLt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtGe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtLe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtGt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtLt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtGe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtLe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(ApiRequestToolSchema).and({
                                                        type: "'apiRequest'",
                                                      }),
                                                    ).or(
                                                      type(CodeToolSchema).and({ type: "'code'" }),
                                                    ),
                                                  ).or(
                                                    type(DtmfToolSchema).and({ type: "'dtmf'" }),
                                                  ),
                                                ).or(
                                                  type(EndCallToolSchema).and({
                                                    type: "'endCall'",
                                                  }),
                                                ),
                                              ).or(
                                                type(FunctionToolSchema).and({
                                                  type: "'function'",
                                                }),
                                              ),
                                            ).or(
                                              type(KnowledgeBaseToolSchema).and({
                                                type: "'knowledgeBase'",
                                              }),
                                            ),
                                          ).or(type(GhlToolSchema).and({ type: "'GhlTool'" })),
                                        ).or(
                                          type(TransferCallToolSchema).and({
                                            type: "'transferCall'",
                                          }),
                                        ),
                                      ).or(type(HandoffToolSchema).and({ type: "'handoff'" })),
                                    ).or(type(BashToolSchema).and({ type: "'bash'" })),
                                  ).or(type(ComputerToolSchema).and({ type: "'computer'" })),
                                ).or(type(TextEditorToolSchema).and({ type: "'textEditor'" })),
                              ).or(type(QueryToolSchema).and({ type: "'query'" })),
                            ).or(
                              type(GoogleCalendarCreateEventToolSchema).and({
                                type: "'google.calendar.event.create'",
                              }),
                            ),
                          ).or(
                            type(GoogleSheetsRowAppendToolSchema).and({
                              type: "'google.sheets.row.append'",
                            }),
                          ),
                        ).or(
                          type(GoogleCalendarCheckAvailabilityToolSchema).and({
                            type: "'google.calendar.availability.check'",
                          }),
                        ),
                      ).or(type(SlackSendMessageToolSchema).and({ type: "'slack.message.send'" })),
                    ).or(type(SmsToolSchema).and({ type: "'sms'" })),
                  ).or(type(McpToolSchema).and({ type: "'mcp'" })),
                ).or(
                  type(GoHighLevelCalendarAvailabilityToolSchema).and({
                    type: "'gohighlevel.calendar.availability.check'",
                  }),
                ),
              ).or(
                type(GoHighLevelCalendarEventCreateToolSchema).and({
                  type: "'gohighlevel.calendar.event.create'",
                }),
              ),
            ).or(
              type(GoHighLevelContactCreateToolSchema).and({
                type: "'gohighlevel.contact.create'",
              }),
            ),
          ).or(type(GoHighLevelContactGetToolSchema).and({ type: "'gohighlevel.contact.get'" })),
        ).or(type(SipRequestToolSchema).and({ type: "'sipRequest'" })),
      ).or(type(VoicemailToolSchema).and({ type: "'voicemail'" })),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTool = os
  .route({
    method: 'POST',
    path: '/tool',
    tags: ['Tools'],
    summary: 'Create Tool',
    successStatus: 201,
  })
  .input(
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
                                            type(
                                              type(
                                                type(CreateApiRequestToolDTOSchema).and({
                                                  type: "'apiRequest'",
                                                }),
                                              ).or(
                                                type(CreateCodeToolDTOSchema).and({
                                                  type: "'CreateCodeToolDTO'",
                                                }),
                                              ),
                                            ).or(
                                              type(CreateDtmfToolDTOSchema).and({ type: "'dtmf'" }),
                                            ),
                                          ).or(
                                            type(CreateEndCallToolDTOSchema).and({
                                              type: "'endCall'",
                                            }),
                                          ),
                                        ).or(
                                          type(CreateFunctionToolDTOSchema).and({
                                            type: "'function'",
                                          }),
                                        ),
                                      ).or(
                                        type(CreateTransferCallToolDTOSchema).and({
                                          type: "'transferCall'",
                                        }),
                                      ),
                                    ).or(
                                      type(CreateHandoffToolDTOSchema).and({ type: "'handoff'" }),
                                    ),
                                  ).or(type(CreateBashToolDTOSchema).and({ type: "'bash'" })),
                                ).or(type(CreateComputerToolDTOSchema).and({ type: "'computer'" })),
                              ).or(
                                type(CreateTextEditorToolDTOSchema).and({ type: "'textEditor'" }),
                              ),
                            ).or(type(CreateQueryToolDTOSchema).and({ type: "'query'" })),
                          ).or(
                            type(CreateGoogleCalendarCreateEventToolDTOSchema).and({
                              type: "'google.calendar.event.create'",
                            }),
                          ),
                        ).or(
                          type(CreateGoogleSheetsRowAppendToolDTOSchema).and({
                            type: "'google.sheets.row.append'",
                          }),
                        ),
                      ).or(
                        type(CreateGoogleCalendarCheckAvailabilityToolDTOSchema).and({
                          type: "'google.calendar.availability.check'",
                        }),
                      ),
                    ).or(
                      type(CreateSlackSendMessageToolDTOSchema).and({
                        type: "'slack.message.send'",
                      }),
                    ),
                  ).or(type(CreateSmsToolDTOSchema).and({ type: "'sms'" })),
                ).or(type(CreateMcpToolDTOSchema).and({ type: "'mcp'" })),
              ).or(
                type(CreateGoHighLevelCalendarAvailabilityToolDTOSchema).and({
                  type: "'gohighlevel.calendar.availability.check'",
                }),
              ),
            ).or(
              type(CreateGoHighLevelCalendarEventCreateToolDTOSchema).and({
                type: "'gohighlevel.calendar.event.create'",
              }),
            ),
          ).or(
            type(CreateGoHighLevelContactCreateToolDTOSchema).and({
              type: "'gohighlevel.contact.create'",
            }),
          ),
        ).or(
          type(CreateGoHighLevelContactGetToolDTOSchema).and({ type: "'gohighlevel.contact.get'" }),
        ),
      ).or(type(CreateSipRequestToolDTOSchema).and({ type: "'sipRequest'" })),
    ).or(type(CreateVoicemailToolDTOSchema).and({ type: "'voicemail'" })),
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
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(ApiRequestToolSchema).and({
                                                      type: "'apiRequest'",
                                                    }),
                                                  ).or(
                                                    type(CodeToolSchema).and({ type: "'code'" }),
                                                  ),
                                                ).or(type(DtmfToolSchema).and({ type: "'dtmf'" })),
                                              ).or(
                                                type(EndCallToolSchema).and({ type: "'endCall'" }),
                                              ),
                                            ).or(
                                              type(FunctionToolSchema).and({ type: "'function'" }),
                                            ),
                                          ).or(
                                            type(KnowledgeBaseToolSchema).and({
                                              type: "'knowledgeBase'",
                                            }),
                                          ),
                                        ).or(type(GhlToolSchema).and({ type: "'GhlTool'" })),
                                      ).or(
                                        type(TransferCallToolSchema).and({
                                          type: "'transferCall'",
                                        }),
                                      ),
                                    ).or(type(HandoffToolSchema).and({ type: "'handoff'" })),
                                  ).or(type(BashToolSchema).and({ type: "'bash'" })),
                                ).or(type(ComputerToolSchema).and({ type: "'computer'" })),
                              ).or(type(TextEditorToolSchema).and({ type: "'textEditor'" })),
                            ).or(type(QueryToolSchema).and({ type: "'query'" })),
                          ).or(
                            type(GoogleCalendarCreateEventToolSchema).and({
                              type: "'google.calendar.event.create'",
                            }),
                          ),
                        ).or(
                          type(GoogleSheetsRowAppendToolSchema).and({
                            type: "'google.sheets.row.append'",
                          }),
                        ),
                      ).or(
                        type(GoogleCalendarCheckAvailabilityToolSchema).and({
                          type: "'google.calendar.availability.check'",
                        }),
                      ),
                    ).or(type(SlackSendMessageToolSchema).and({ type: "'slack.message.send'" })),
                  ).or(type(SmsToolSchema).and({ type: "'sms'" })),
                ).or(type(McpToolSchema).and({ type: "'mcp'" })),
              ).or(
                type(GoHighLevelCalendarAvailabilityToolSchema).and({
                  type: "'gohighlevel.calendar.availability.check'",
                }),
              ),
            ).or(
              type(GoHighLevelCalendarEventCreateToolSchema).and({
                type: "'gohighlevel.calendar.event.create'",
              }),
            ),
          ).or(
            type(GoHighLevelContactCreateToolSchema).and({ type: "'gohighlevel.contact.create'" }),
          ),
        ).or(type(GoHighLevelContactGetToolSchema).and({ type: "'gohighlevel.contact.get'" })),
      ).or(type(SipRequestToolSchema).and({ type: "'sipRequest'" })),
    ).or(type(VoicemailToolSchema).and({ type: "'voicemail'" })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolId = os
  .route({ method: 'GET', path: '/tool/{id}', tags: ['Tools'], summary: 'Get Tool' })
  .input(type({ id: type('string.uuid') }))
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
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(ApiRequestToolSchema).and({
                                                      type: "'apiRequest'",
                                                    }),
                                                  ).or(
                                                    type(CodeToolSchema).and({ type: "'code'" }),
                                                  ),
                                                ).or(type(DtmfToolSchema).and({ type: "'dtmf'" })),
                                              ).or(
                                                type(EndCallToolSchema).and({ type: "'endCall'" }),
                                              ),
                                            ).or(
                                              type(FunctionToolSchema).and({ type: "'function'" }),
                                            ),
                                          ).or(
                                            type(KnowledgeBaseToolSchema).and({
                                              type: "'knowledgeBase'",
                                            }),
                                          ),
                                        ).or(type(GhlToolSchema).and({ type: "'GhlTool'" })),
                                      ).or(
                                        type(TransferCallToolSchema).and({
                                          type: "'transferCall'",
                                        }),
                                      ),
                                    ).or(type(HandoffToolSchema).and({ type: "'handoff'" })),
                                  ).or(type(BashToolSchema).and({ type: "'bash'" })),
                                ).or(type(ComputerToolSchema).and({ type: "'computer'" })),
                              ).or(type(TextEditorToolSchema).and({ type: "'textEditor'" })),
                            ).or(type(QueryToolSchema).and({ type: "'query'" })),
                          ).or(
                            type(GoogleCalendarCreateEventToolSchema).and({
                              type: "'google.calendar.event.create'",
                            }),
                          ),
                        ).or(
                          type(GoogleSheetsRowAppendToolSchema).and({
                            type: "'google.sheets.row.append'",
                          }),
                        ),
                      ).or(
                        type(GoogleCalendarCheckAvailabilityToolSchema).and({
                          type: "'google.calendar.availability.check'",
                        }),
                      ),
                    ).or(type(SlackSendMessageToolSchema).and({ type: "'slack.message.send'" })),
                  ).or(type(SmsToolSchema).and({ type: "'sms'" })),
                ).or(type(McpToolSchema).and({ type: "'mcp'" })),
              ).or(
                type(GoHighLevelCalendarAvailabilityToolSchema).and({
                  type: "'gohighlevel.calendar.availability.check'",
                }),
              ),
            ).or(
              type(GoHighLevelCalendarEventCreateToolSchema).and({
                type: "'gohighlevel.calendar.event.create'",
              }),
            ),
          ).or(
            type(GoHighLevelContactCreateToolSchema).and({ type: "'gohighlevel.contact.create'" }),
          ),
        ).or(type(GoHighLevelContactGetToolSchema).and({ type: "'gohighlevel.contact.get'" })),
      ).or(type(SipRequestToolSchema).and({ type: "'sipRequest'" })),
    ).or(type(VoicemailToolSchema).and({ type: "'voicemail'" })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteToolId = os
  .route({ method: 'DELETE', path: '/tool/{id}', tags: ['Tools'], summary: 'Delete Tool' })
  .input(type({ id: type('string.uuid') }))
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
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(ApiRequestToolSchema).and({
                                                      type: "'apiRequest'",
                                                    }),
                                                  ).or(
                                                    type(CodeToolSchema).and({ type: "'code'" }),
                                                  ),
                                                ).or(type(DtmfToolSchema).and({ type: "'dtmf'" })),
                                              ).or(
                                                type(EndCallToolSchema).and({ type: "'endCall'" }),
                                              ),
                                            ).or(
                                              type(FunctionToolSchema).and({ type: "'function'" }),
                                            ),
                                          ).or(
                                            type(KnowledgeBaseToolSchema).and({
                                              type: "'knowledgeBase'",
                                            }),
                                          ),
                                        ).or(type(GhlToolSchema).and({ type: "'GhlTool'" })),
                                      ).or(
                                        type(TransferCallToolSchema).and({
                                          type: "'transferCall'",
                                        }),
                                      ),
                                    ).or(type(HandoffToolSchema).and({ type: "'handoff'" })),
                                  ).or(type(BashToolSchema).and({ type: "'bash'" })),
                                ).or(type(ComputerToolSchema).and({ type: "'computer'" })),
                              ).or(type(TextEditorToolSchema).and({ type: "'textEditor'" })),
                            ).or(type(QueryToolSchema).and({ type: "'query'" })),
                          ).or(
                            type(GoogleCalendarCreateEventToolSchema).and({
                              type: "'google.calendar.event.create'",
                            }),
                          ),
                        ).or(
                          type(GoogleSheetsRowAppendToolSchema).and({
                            type: "'google.sheets.row.append'",
                          }),
                        ),
                      ).or(
                        type(GoogleCalendarCheckAvailabilityToolSchema).and({
                          type: "'google.calendar.availability.check'",
                        }),
                      ),
                    ).or(type(SlackSendMessageToolSchema).and({ type: "'slack.message.send'" })),
                  ).or(type(SmsToolSchema).and({ type: "'sms'" })),
                ).or(type(McpToolSchema).and({ type: "'mcp'" })),
              ).or(
                type(GoHighLevelCalendarAvailabilityToolSchema).and({
                  type: "'gohighlevel.calendar.availability.check'",
                }),
              ),
            ).or(
              type(GoHighLevelCalendarEventCreateToolSchema).and({
                type: "'gohighlevel.calendar.event.create'",
              }),
            ),
          ).or(
            type(GoHighLevelContactCreateToolSchema).and({ type: "'gohighlevel.contact.create'" }),
          ),
        ).or(type(GoHighLevelContactGetToolSchema).and({ type: "'gohighlevel.contact.get'" })),
      ).or(type(SipRequestToolSchema).and({ type: "'sipRequest'" })),
    ).or(type(VoicemailToolSchema).and({ type: "'voicemail'" })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchToolId = os
  .route({ method: 'PATCH', path: '/tool/{id}', tags: ['Tools'], summary: 'Update Tool' })
  .input(type({ id: type('string.uuid') }))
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
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(ApiRequestToolSchema).and({
                                                      type: "'apiRequest'",
                                                    }),
                                                  ).or(
                                                    type(CodeToolSchema).and({ type: "'code'" }),
                                                  ),
                                                ).or(type(DtmfToolSchema).and({ type: "'dtmf'" })),
                                              ).or(
                                                type(EndCallToolSchema).and({ type: "'endCall'" }),
                                              ),
                                            ).or(
                                              type(FunctionToolSchema).and({ type: "'function'" }),
                                            ),
                                          ).or(
                                            type(KnowledgeBaseToolSchema).and({
                                              type: "'knowledgeBase'",
                                            }),
                                          ),
                                        ).or(type(GhlToolSchema).and({ type: "'GhlTool'" })),
                                      ).or(
                                        type(TransferCallToolSchema).and({
                                          type: "'transferCall'",
                                        }),
                                      ),
                                    ).or(type(HandoffToolSchema).and({ type: "'handoff'" })),
                                  ).or(type(BashToolSchema).and({ type: "'bash'" })),
                                ).or(type(ComputerToolSchema).and({ type: "'computer'" })),
                              ).or(type(TextEditorToolSchema).and({ type: "'textEditor'" })),
                            ).or(type(QueryToolSchema).and({ type: "'query'" })),
                          ).or(
                            type(GoogleCalendarCreateEventToolSchema).and({
                              type: "'google.calendar.event.create'",
                            }),
                          ),
                        ).or(
                          type(GoogleSheetsRowAppendToolSchema).and({
                            type: "'google.sheets.row.append'",
                          }),
                        ),
                      ).or(
                        type(GoogleCalendarCheckAvailabilityToolSchema).and({
                          type: "'google.calendar.availability.check'",
                        }),
                      ),
                    ).or(type(SlackSendMessageToolSchema).and({ type: "'slack.message.send'" })),
                  ).or(type(SmsToolSchema).and({ type: "'sms'" })),
                ).or(type(McpToolSchema).and({ type: "'mcp'" })),
              ).or(
                type(GoHighLevelCalendarAvailabilityToolSchema).and({
                  type: "'gohighlevel.calendar.availability.check'",
                }),
              ),
            ).or(
              type(GoHighLevelCalendarEventCreateToolSchema).and({
                type: "'gohighlevel.calendar.event.create'",
              }),
            ),
          ).or(
            type(GoHighLevelContactCreateToolSchema).and({ type: "'gohighlevel.contact.create'" }),
          ),
        ).or(type(GoHighLevelContactGetToolSchema).and({ type: "'gohighlevel.contact.get'" })),
      ).or(type(SipRequestToolSchema).and({ type: "'sipRequest'" })),
    ).or(type(VoicemailToolSchema).and({ type: "'voicemail'" })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
