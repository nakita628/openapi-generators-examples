import { initTRPC, TRPCError } from '@trpc/server'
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
  UpdateApiRequestToolDTOSchema,
  UpdateBashToolDTOSchema,
  UpdateCodeToolDTOSchema,
  UpdateComputerToolDTOSchema,
  UpdateDtmfToolDTOSchema,
  UpdateEndCallToolDTOSchema,
  UpdateFunctionToolDTOSchema,
  UpdateGoHighLevelCalendarAvailabilityToolDTOSchema,
  UpdateGoHighLevelCalendarEventCreateToolDTOSchema,
  UpdateGoHighLevelContactCreateToolDTOSchema,
  UpdateGoHighLevelContactGetToolDTOSchema,
  UpdateGoogleCalendarCheckAvailabilityToolDTOSchema,
  UpdateGoogleCalendarCreateEventToolDTOSchema,
  UpdateGoogleSheetsRowAppendToolDTOSchema,
  UpdateHandoffToolDTOSchema,
  UpdateKnowledgeBaseToolDTOSchema,
  UpdateMcpToolDTOSchema,
  UpdateQueryToolDTOSchema,
  UpdateSipRequestToolDTOSchema,
  UpdateSlackSendMessageToolDTOSchema,
  UpdateSmsToolDTOSchema,
  UpdateTextEditorToolDTOSchema,
  UpdateTransferCallToolDTOSchema,
  UpdateVoicemailToolDTOSchema,
  VoicemailToolSchema,
} from '../components'

const t = initTRPC.create()

export const toolRouter = t.router({
  getTool: t.procedure
    .input(
      z.object({
        limit: z.number().min(0).max(1000).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTool: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteToolId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchToolId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        body: z.xor([
          z.intersection(
            UpdateApiRequestToolDTOSchema,
            z.object({ type: z.literal('apiRequest') }),
          ),
          z.intersection(
            UpdateCodeToolDTOSchema,
            z.object({ type: z.literal('UpdateCodeToolDTO') }),
          ),
          z.intersection(UpdateDtmfToolDTOSchema, z.object({ type: z.literal('dtmf') })),
          z.intersection(UpdateEndCallToolDTOSchema, z.object({ type: z.literal('endCall') })),
          z.intersection(UpdateFunctionToolDTOSchema, z.object({ type: z.literal('function') })),
          z.intersection(
            UpdateKnowledgeBaseToolDTOSchema,
            z.object({ type: z.literal('knowledgeBase') }),
          ),
          z.intersection(
            UpdateTransferCallToolDTOSchema,
            z.object({ type: z.literal('transferCall') }),
          ),
          z.intersection(UpdateHandoffToolDTOSchema, z.object({ type: z.literal('handoff') })),
          z.intersection(UpdateBashToolDTOSchema, z.object({ type: z.literal('bash') })),
          z.intersection(UpdateComputerToolDTOSchema, z.object({ type: z.literal('computer') })),
          z.intersection(
            UpdateTextEditorToolDTOSchema,
            z.object({ type: z.literal('textEditor') }),
          ),
          z.intersection(UpdateQueryToolDTOSchema, z.object({ type: z.literal('query') })),
          z.intersection(
            UpdateGoogleCalendarCreateEventToolDTOSchema,
            z.object({ type: z.literal('google.calendar.event.create') }),
          ),
          z.intersection(
            UpdateGoogleSheetsRowAppendToolDTOSchema,
            z.object({ type: z.literal('google.sheets.row.append') }),
          ),
          z.intersection(
            UpdateGoogleCalendarCheckAvailabilityToolDTOSchema,
            z.object({ type: z.literal('google.calendar.availability.check') }),
          ),
          z.intersection(
            UpdateSlackSendMessageToolDTOSchema,
            z.object({ type: z.literal('slack.message.send') }),
          ),
          z.intersection(UpdateSmsToolDTOSchema, z.object({ type: z.literal('sms') })),
          z.intersection(UpdateMcpToolDTOSchema, z.object({ type: z.literal('mcp') })),
          z.intersection(
            UpdateGoHighLevelCalendarAvailabilityToolDTOSchema,
            z.object({ type: z.literal('gohighlevel.calendar.availability.check') }),
          ),
          z.intersection(
            UpdateGoHighLevelCalendarEventCreateToolDTOSchema,
            z.object({ type: z.literal('gohighlevel.calendar.event.create') }),
          ),
          z.intersection(
            UpdateGoHighLevelContactCreateToolDTOSchema,
            z.object({ type: z.literal('gohighlevel.contact.create') }),
          ),
          z.intersection(
            UpdateGoHighLevelContactGetToolDTOSchema,
            z.object({ type: z.literal('gohighlevel.contact.get') }),
          ),
          z.intersection(
            UpdateSipRequestToolDTOSchema,
            z.object({ type: z.literal('sipRequest') }),
          ),
          z.intersection(UpdateVoicemailToolDTOSchema, z.object({ type: z.literal('voicemail') })),
        ]),
      }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
