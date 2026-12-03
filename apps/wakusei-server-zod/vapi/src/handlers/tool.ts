import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(1000),
        )
        .exactOptional(),
      createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(
    z.array(
      z.xor([
        z.intersection(ApiRequestToolSchema, z.object({ type: z.literal('apiRequest') })),
        z.intersection(CodeToolSchema, z.object({ type: z.literal('code') })),
        z.intersection(DtmfToolSchema, z.object({ type: z.literal('dtmf') })),
        z.intersection(EndCallToolSchema, z.object({ type: z.literal('endCall') })),
        z.intersection(FunctionToolSchema, z.object({ type: z.literal('function') })),
        z.intersection(KnowledgeBaseToolSchema, z.object({ type: z.literal('knowledgeBase') })),
        z.intersection(GhlToolSchema, z.object({ type: z.literal('GhlTool') })),
        z.intersection(TransferCallToolSchema, z.object({ type: z.literal('transferCall') })),
        z.intersection(HandoffToolSchema, z.object({ type: z.literal('handoff') })),
        z.intersection(BashToolSchema, z.object({ type: z.literal('bash') })),
        z.intersection(ComputerToolSchema, z.object({ type: z.literal('computer') })),
        z.intersection(TextEditorToolSchema, z.object({ type: z.literal('textEditor') })),
        z.intersection(QueryToolSchema, z.object({ type: z.literal('query') })),
        z.intersection(
          GoogleCalendarCreateEventToolSchema,
          z.object({ type: z.literal('google.calendar.event.create') }),
        ),
        z.intersection(
          GoogleSheetsRowAppendToolSchema,
          z.object({ type: z.literal('google.sheets.row.append') }),
        ),
        z.intersection(
          GoogleCalendarCheckAvailabilityToolSchema,
          z.object({ type: z.literal('google.calendar.availability.check') }),
        ),
        z.intersection(
          SlackSendMessageToolSchema,
          z.object({ type: z.literal('slack.message.send') }),
        ),
        z.intersection(SmsToolSchema, z.object({ type: z.literal('sms') })),
        z.intersection(McpToolSchema, z.object({ type: z.literal('mcp') })),
        z.intersection(
          GoHighLevelCalendarAvailabilityToolSchema,
          z.object({ type: z.literal('gohighlevel.calendar.availability.check') }),
        ),
        z.intersection(
          GoHighLevelCalendarEventCreateToolSchema,
          z.object({ type: z.literal('gohighlevel.calendar.event.create') }),
        ),
        z.intersection(
          GoHighLevelContactCreateToolSchema,
          z.object({ type: z.literal('gohighlevel.contact.create') }),
        ),
        z.intersection(
          GoHighLevelContactGetToolSchema,
          z.object({ type: z.literal('gohighlevel.contact.get') }),
        ),
        z.intersection(SipRequestToolSchema, z.object({ type: z.literal('sipRequest') })),
        z.intersection(VoicemailToolSchema, z.object({ type: z.literal('voicemail') })),
      ]),
    ),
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
    z.xor([
      z.intersection(CreateApiRequestToolDTOSchema, z.object({ type: z.literal('apiRequest') })),
      z.intersection(CreateCodeToolDTOSchema, z.object({ type: z.literal('CreateCodeToolDTO') })),
      z.intersection(CreateDtmfToolDTOSchema, z.object({ type: z.literal('dtmf') })),
      z.intersection(CreateEndCallToolDTOSchema, z.object({ type: z.literal('endCall') })),
      z.intersection(CreateFunctionToolDTOSchema, z.object({ type: z.literal('function') })),
      z.intersection(
        CreateTransferCallToolDTOSchema,
        z.object({ type: z.literal('transferCall') }),
      ),
      z.intersection(CreateHandoffToolDTOSchema, z.object({ type: z.literal('handoff') })),
      z.intersection(CreateBashToolDTOSchema, z.object({ type: z.literal('bash') })),
      z.intersection(CreateComputerToolDTOSchema, z.object({ type: z.literal('computer') })),
      z.intersection(CreateTextEditorToolDTOSchema, z.object({ type: z.literal('textEditor') })),
      z.intersection(CreateQueryToolDTOSchema, z.object({ type: z.literal('query') })),
      z.intersection(
        CreateGoogleCalendarCreateEventToolDTOSchema,
        z.object({ type: z.literal('google.calendar.event.create') }),
      ),
      z.intersection(
        CreateGoogleSheetsRowAppendToolDTOSchema,
        z.object({ type: z.literal('google.sheets.row.append') }),
      ),
      z.intersection(
        CreateGoogleCalendarCheckAvailabilityToolDTOSchema,
        z.object({ type: z.literal('google.calendar.availability.check') }),
      ),
      z.intersection(
        CreateSlackSendMessageToolDTOSchema,
        z.object({ type: z.literal('slack.message.send') }),
      ),
      z.intersection(CreateSmsToolDTOSchema, z.object({ type: z.literal('sms') })),
      z.intersection(CreateMcpToolDTOSchema, z.object({ type: z.literal('mcp') })),
      z.intersection(
        CreateGoHighLevelCalendarAvailabilityToolDTOSchema,
        z.object({ type: z.literal('gohighlevel.calendar.availability.check') }),
      ),
      z.intersection(
        CreateGoHighLevelCalendarEventCreateToolDTOSchema,
        z.object({ type: z.literal('gohighlevel.calendar.event.create') }),
      ),
      z.intersection(
        CreateGoHighLevelContactCreateToolDTOSchema,
        z.object({ type: z.literal('gohighlevel.contact.create') }),
      ),
      z.intersection(
        CreateGoHighLevelContactGetToolDTOSchema,
        z.object({ type: z.literal('gohighlevel.contact.get') }),
      ),
      z.intersection(CreateSipRequestToolDTOSchema, z.object({ type: z.literal('sipRequest') })),
      z.intersection(CreateVoicemailToolDTOSchema, z.object({ type: z.literal('voicemail') })),
    ]),
  )
  .output(
    z.xor([
      z.intersection(ApiRequestToolSchema, z.object({ type: z.literal('apiRequest') })),
      z.intersection(CodeToolSchema, z.object({ type: z.literal('code') })),
      z.intersection(DtmfToolSchema, z.object({ type: z.literal('dtmf') })),
      z.intersection(EndCallToolSchema, z.object({ type: z.literal('endCall') })),
      z.intersection(FunctionToolSchema, z.object({ type: z.literal('function') })),
      z.intersection(KnowledgeBaseToolSchema, z.object({ type: z.literal('knowledgeBase') })),
      z.intersection(GhlToolSchema, z.object({ type: z.literal('GhlTool') })),
      z.intersection(TransferCallToolSchema, z.object({ type: z.literal('transferCall') })),
      z.intersection(HandoffToolSchema, z.object({ type: z.literal('handoff') })),
      z.intersection(BashToolSchema, z.object({ type: z.literal('bash') })),
      z.intersection(ComputerToolSchema, z.object({ type: z.literal('computer') })),
      z.intersection(TextEditorToolSchema, z.object({ type: z.literal('textEditor') })),
      z.intersection(QueryToolSchema, z.object({ type: z.literal('query') })),
      z.intersection(
        GoogleCalendarCreateEventToolSchema,
        z.object({ type: z.literal('google.calendar.event.create') }),
      ),
      z.intersection(
        GoogleSheetsRowAppendToolSchema,
        z.object({ type: z.literal('google.sheets.row.append') }),
      ),
      z.intersection(
        GoogleCalendarCheckAvailabilityToolSchema,
        z.object({ type: z.literal('google.calendar.availability.check') }),
      ),
      z.intersection(
        SlackSendMessageToolSchema,
        z.object({ type: z.literal('slack.message.send') }),
      ),
      z.intersection(SmsToolSchema, z.object({ type: z.literal('sms') })),
      z.intersection(McpToolSchema, z.object({ type: z.literal('mcp') })),
      z.intersection(
        GoHighLevelCalendarAvailabilityToolSchema,
        z.object({ type: z.literal('gohighlevel.calendar.availability.check') }),
      ),
      z.intersection(
        GoHighLevelCalendarEventCreateToolSchema,
        z.object({ type: z.literal('gohighlevel.calendar.event.create') }),
      ),
      z.intersection(
        GoHighLevelContactCreateToolSchema,
        z.object({ type: z.literal('gohighlevel.contact.create') }),
      ),
      z.intersection(
        GoHighLevelContactGetToolSchema,
        z.object({ type: z.literal('gohighlevel.contact.get') }),
      ),
      z.intersection(SipRequestToolSchema, z.object({ type: z.literal('sipRequest') })),
      z.intersection(VoicemailToolSchema, z.object({ type: z.literal('voicemail') })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolId = os
  .route({ method: 'GET', path: '/tool/{id}', tags: ['Tools'], summary: 'Get Tool' })
  .input(z.object({ id: z.uuid() }))
  .output(
    z.xor([
      z.intersection(ApiRequestToolSchema, z.object({ type: z.literal('apiRequest') })),
      z.intersection(CodeToolSchema, z.object({ type: z.literal('code') })),
      z.intersection(DtmfToolSchema, z.object({ type: z.literal('dtmf') })),
      z.intersection(EndCallToolSchema, z.object({ type: z.literal('endCall') })),
      z.intersection(FunctionToolSchema, z.object({ type: z.literal('function') })),
      z.intersection(KnowledgeBaseToolSchema, z.object({ type: z.literal('knowledgeBase') })),
      z.intersection(GhlToolSchema, z.object({ type: z.literal('GhlTool') })),
      z.intersection(TransferCallToolSchema, z.object({ type: z.literal('transferCall') })),
      z.intersection(HandoffToolSchema, z.object({ type: z.literal('handoff') })),
      z.intersection(BashToolSchema, z.object({ type: z.literal('bash') })),
      z.intersection(ComputerToolSchema, z.object({ type: z.literal('computer') })),
      z.intersection(TextEditorToolSchema, z.object({ type: z.literal('textEditor') })),
      z.intersection(QueryToolSchema, z.object({ type: z.literal('query') })),
      z.intersection(
        GoogleCalendarCreateEventToolSchema,
        z.object({ type: z.literal('google.calendar.event.create') }),
      ),
      z.intersection(
        GoogleSheetsRowAppendToolSchema,
        z.object({ type: z.literal('google.sheets.row.append') }),
      ),
      z.intersection(
        GoogleCalendarCheckAvailabilityToolSchema,
        z.object({ type: z.literal('google.calendar.availability.check') }),
      ),
      z.intersection(
        SlackSendMessageToolSchema,
        z.object({ type: z.literal('slack.message.send') }),
      ),
      z.intersection(SmsToolSchema, z.object({ type: z.literal('sms') })),
      z.intersection(McpToolSchema, z.object({ type: z.literal('mcp') })),
      z.intersection(
        GoHighLevelCalendarAvailabilityToolSchema,
        z.object({ type: z.literal('gohighlevel.calendar.availability.check') }),
      ),
      z.intersection(
        GoHighLevelCalendarEventCreateToolSchema,
        z.object({ type: z.literal('gohighlevel.calendar.event.create') }),
      ),
      z.intersection(
        GoHighLevelContactCreateToolSchema,
        z.object({ type: z.literal('gohighlevel.contact.create') }),
      ),
      z.intersection(
        GoHighLevelContactGetToolSchema,
        z.object({ type: z.literal('gohighlevel.contact.get') }),
      ),
      z.intersection(SipRequestToolSchema, z.object({ type: z.literal('sipRequest') })),
      z.intersection(VoicemailToolSchema, z.object({ type: z.literal('voicemail') })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteToolId = os
  .route({ method: 'DELETE', path: '/tool/{id}', tags: ['Tools'], summary: 'Delete Tool' })
  .input(z.object({ id: z.uuid() }))
  .output(
    z.xor([
      z.intersection(ApiRequestToolSchema, z.object({ type: z.literal('apiRequest') })),
      z.intersection(CodeToolSchema, z.object({ type: z.literal('code') })),
      z.intersection(DtmfToolSchema, z.object({ type: z.literal('dtmf') })),
      z.intersection(EndCallToolSchema, z.object({ type: z.literal('endCall') })),
      z.intersection(FunctionToolSchema, z.object({ type: z.literal('function') })),
      z.intersection(KnowledgeBaseToolSchema, z.object({ type: z.literal('knowledgeBase') })),
      z.intersection(GhlToolSchema, z.object({ type: z.literal('GhlTool') })),
      z.intersection(TransferCallToolSchema, z.object({ type: z.literal('transferCall') })),
      z.intersection(HandoffToolSchema, z.object({ type: z.literal('handoff') })),
      z.intersection(BashToolSchema, z.object({ type: z.literal('bash') })),
      z.intersection(ComputerToolSchema, z.object({ type: z.literal('computer') })),
      z.intersection(TextEditorToolSchema, z.object({ type: z.literal('textEditor') })),
      z.intersection(QueryToolSchema, z.object({ type: z.literal('query') })),
      z.intersection(
        GoogleCalendarCreateEventToolSchema,
        z.object({ type: z.literal('google.calendar.event.create') }),
      ),
      z.intersection(
        GoogleSheetsRowAppendToolSchema,
        z.object({ type: z.literal('google.sheets.row.append') }),
      ),
      z.intersection(
        GoogleCalendarCheckAvailabilityToolSchema,
        z.object({ type: z.literal('google.calendar.availability.check') }),
      ),
      z.intersection(
        SlackSendMessageToolSchema,
        z.object({ type: z.literal('slack.message.send') }),
      ),
      z.intersection(SmsToolSchema, z.object({ type: z.literal('sms') })),
      z.intersection(McpToolSchema, z.object({ type: z.literal('mcp') })),
      z.intersection(
        GoHighLevelCalendarAvailabilityToolSchema,
        z.object({ type: z.literal('gohighlevel.calendar.availability.check') }),
      ),
      z.intersection(
        GoHighLevelCalendarEventCreateToolSchema,
        z.object({ type: z.literal('gohighlevel.calendar.event.create') }),
      ),
      z.intersection(
        GoHighLevelContactCreateToolSchema,
        z.object({ type: z.literal('gohighlevel.contact.create') }),
      ),
      z.intersection(
        GoHighLevelContactGetToolSchema,
        z.object({ type: z.literal('gohighlevel.contact.get') }),
      ),
      z.intersection(SipRequestToolSchema, z.object({ type: z.literal('sipRequest') })),
      z.intersection(VoicemailToolSchema, z.object({ type: z.literal('voicemail') })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchToolId = os
  .route({ method: 'PATCH', path: '/tool/{id}', tags: ['Tools'], summary: 'Update Tool' })
  .input(z.object({ id: z.uuid() }))
  .output(
    z.xor([
      z.intersection(ApiRequestToolSchema, z.object({ type: z.literal('apiRequest') })),
      z.intersection(CodeToolSchema, z.object({ type: z.literal('code') })),
      z.intersection(DtmfToolSchema, z.object({ type: z.literal('dtmf') })),
      z.intersection(EndCallToolSchema, z.object({ type: z.literal('endCall') })),
      z.intersection(FunctionToolSchema, z.object({ type: z.literal('function') })),
      z.intersection(KnowledgeBaseToolSchema, z.object({ type: z.literal('knowledgeBase') })),
      z.intersection(GhlToolSchema, z.object({ type: z.literal('GhlTool') })),
      z.intersection(TransferCallToolSchema, z.object({ type: z.literal('transferCall') })),
      z.intersection(HandoffToolSchema, z.object({ type: z.literal('handoff') })),
      z.intersection(BashToolSchema, z.object({ type: z.literal('bash') })),
      z.intersection(ComputerToolSchema, z.object({ type: z.literal('computer') })),
      z.intersection(TextEditorToolSchema, z.object({ type: z.literal('textEditor') })),
      z.intersection(QueryToolSchema, z.object({ type: z.literal('query') })),
      z.intersection(
        GoogleCalendarCreateEventToolSchema,
        z.object({ type: z.literal('google.calendar.event.create') }),
      ),
      z.intersection(
        GoogleSheetsRowAppendToolSchema,
        z.object({ type: z.literal('google.sheets.row.append') }),
      ),
      z.intersection(
        GoogleCalendarCheckAvailabilityToolSchema,
        z.object({ type: z.literal('google.calendar.availability.check') }),
      ),
      z.intersection(
        SlackSendMessageToolSchema,
        z.object({ type: z.literal('slack.message.send') }),
      ),
      z.intersection(SmsToolSchema, z.object({ type: z.literal('sms') })),
      z.intersection(McpToolSchema, z.object({ type: z.literal('mcp') })),
      z.intersection(
        GoHighLevelCalendarAvailabilityToolSchema,
        z.object({ type: z.literal('gohighlevel.calendar.availability.check') }),
      ),
      z.intersection(
        GoHighLevelCalendarEventCreateToolSchema,
        z.object({ type: z.literal('gohighlevel.calendar.event.create') }),
      ),
      z.intersection(
        GoHighLevelContactCreateToolSchema,
        z.object({ type: z.literal('gohighlevel.contact.create') }),
      ),
      z.intersection(
        GoHighLevelContactGetToolSchema,
        z.object({ type: z.literal('gohighlevel.contact.get') }),
      ),
      z.intersection(SipRequestToolSchema, z.object({ type: z.literal('sipRequest') })),
      z.intersection(VoicemailToolSchema, z.object({ type: z.literal('voicemail') })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
