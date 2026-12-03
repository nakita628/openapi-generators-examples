import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      createdAtGt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAtLt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAtGe: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAtLe: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAtGt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAtLt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAtGe: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAtLe: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(
    v.array(
      v.union([
        v.intersect([ApiRequestToolSchema, v.object({ type: v.literal('apiRequest') })]),
        v.intersect([CodeToolSchema, v.object({ type: v.literal('code') })]),
        v.intersect([DtmfToolSchema, v.object({ type: v.literal('dtmf') })]),
        v.intersect([EndCallToolSchema, v.object({ type: v.literal('endCall') })]),
        v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
        v.intersect([KnowledgeBaseToolSchema, v.object({ type: v.literal('knowledgeBase') })]),
        v.intersect([GhlToolSchema, v.object({ type: v.literal('GhlTool') })]),
        v.intersect([TransferCallToolSchema, v.object({ type: v.literal('transferCall') })]),
        v.intersect([HandoffToolSchema, v.object({ type: v.literal('handoff') })]),
        v.intersect([BashToolSchema, v.object({ type: v.literal('bash') })]),
        v.intersect([ComputerToolSchema, v.object({ type: v.literal('computer') })]),
        v.intersect([TextEditorToolSchema, v.object({ type: v.literal('textEditor') })]),
        v.intersect([QueryToolSchema, v.object({ type: v.literal('query') })]),
        v.intersect([
          GoogleCalendarCreateEventToolSchema,
          v.object({ type: v.literal('google.calendar.event.create') }),
        ]),
        v.intersect([
          GoogleSheetsRowAppendToolSchema,
          v.object({ type: v.literal('google.sheets.row.append') }),
        ]),
        v.intersect([
          GoogleCalendarCheckAvailabilityToolSchema,
          v.object({ type: v.literal('google.calendar.availability.check') }),
        ]),
        v.intersect([
          SlackSendMessageToolSchema,
          v.object({ type: v.literal('slack.message.send') }),
        ]),
        v.intersect([SmsToolSchema, v.object({ type: v.literal('sms') })]),
        v.intersect([McpToolSchema, v.object({ type: v.literal('mcp') })]),
        v.intersect([
          GoHighLevelCalendarAvailabilityToolSchema,
          v.object({ type: v.literal('gohighlevel.calendar.availability.check') }),
        ]),
        v.intersect([
          GoHighLevelCalendarEventCreateToolSchema,
          v.object({ type: v.literal('gohighlevel.calendar.event.create') }),
        ]),
        v.intersect([
          GoHighLevelContactCreateToolSchema,
          v.object({ type: v.literal('gohighlevel.contact.create') }),
        ]),
        v.intersect([
          GoHighLevelContactGetToolSchema,
          v.object({ type: v.literal('gohighlevel.contact.get') }),
        ]),
        v.intersect([SipRequestToolSchema, v.object({ type: v.literal('sipRequest') })]),
        v.intersect([VoicemailToolSchema, v.object({ type: v.literal('voicemail') })]),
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
    v.union([
      v.intersect([CreateApiRequestToolDTOSchema, v.object({ type: v.literal('apiRequest') })]),
      v.intersect([CreateCodeToolDTOSchema, v.object({ type: v.literal('CreateCodeToolDTO') })]),
      v.intersect([CreateDtmfToolDTOSchema, v.object({ type: v.literal('dtmf') })]),
      v.intersect([CreateEndCallToolDTOSchema, v.object({ type: v.literal('endCall') })]),
      v.intersect([CreateFunctionToolDTOSchema, v.object({ type: v.literal('function') })]),
      v.intersect([CreateTransferCallToolDTOSchema, v.object({ type: v.literal('transferCall') })]),
      v.intersect([CreateHandoffToolDTOSchema, v.object({ type: v.literal('handoff') })]),
      v.intersect([CreateBashToolDTOSchema, v.object({ type: v.literal('bash') })]),
      v.intersect([CreateComputerToolDTOSchema, v.object({ type: v.literal('computer') })]),
      v.intersect([CreateTextEditorToolDTOSchema, v.object({ type: v.literal('textEditor') })]),
      v.intersect([CreateQueryToolDTOSchema, v.object({ type: v.literal('query') })]),
      v.intersect([
        CreateGoogleCalendarCreateEventToolDTOSchema,
        v.object({ type: v.literal('google.calendar.event.create') }),
      ]),
      v.intersect([
        CreateGoogleSheetsRowAppendToolDTOSchema,
        v.object({ type: v.literal('google.sheets.row.append') }),
      ]),
      v.intersect([
        CreateGoogleCalendarCheckAvailabilityToolDTOSchema,
        v.object({ type: v.literal('google.calendar.availability.check') }),
      ]),
      v.intersect([
        CreateSlackSendMessageToolDTOSchema,
        v.object({ type: v.literal('slack.message.send') }),
      ]),
      v.intersect([CreateSmsToolDTOSchema, v.object({ type: v.literal('sms') })]),
      v.intersect([CreateMcpToolDTOSchema, v.object({ type: v.literal('mcp') })]),
      v.intersect([
        CreateGoHighLevelCalendarAvailabilityToolDTOSchema,
        v.object({ type: v.literal('gohighlevel.calendar.availability.check') }),
      ]),
      v.intersect([
        CreateGoHighLevelCalendarEventCreateToolDTOSchema,
        v.object({ type: v.literal('gohighlevel.calendar.event.create') }),
      ]),
      v.intersect([
        CreateGoHighLevelContactCreateToolDTOSchema,
        v.object({ type: v.literal('gohighlevel.contact.create') }),
      ]),
      v.intersect([
        CreateGoHighLevelContactGetToolDTOSchema,
        v.object({ type: v.literal('gohighlevel.contact.get') }),
      ]),
      v.intersect([CreateSipRequestToolDTOSchema, v.object({ type: v.literal('sipRequest') })]),
      v.intersect([CreateVoicemailToolDTOSchema, v.object({ type: v.literal('voicemail') })]),
    ]),
  )
  .output(
    v.union([
      v.intersect([ApiRequestToolSchema, v.object({ type: v.literal('apiRequest') })]),
      v.intersect([CodeToolSchema, v.object({ type: v.literal('code') })]),
      v.intersect([DtmfToolSchema, v.object({ type: v.literal('dtmf') })]),
      v.intersect([EndCallToolSchema, v.object({ type: v.literal('endCall') })]),
      v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
      v.intersect([KnowledgeBaseToolSchema, v.object({ type: v.literal('knowledgeBase') })]),
      v.intersect([GhlToolSchema, v.object({ type: v.literal('GhlTool') })]),
      v.intersect([TransferCallToolSchema, v.object({ type: v.literal('transferCall') })]),
      v.intersect([HandoffToolSchema, v.object({ type: v.literal('handoff') })]),
      v.intersect([BashToolSchema, v.object({ type: v.literal('bash') })]),
      v.intersect([ComputerToolSchema, v.object({ type: v.literal('computer') })]),
      v.intersect([TextEditorToolSchema, v.object({ type: v.literal('textEditor') })]),
      v.intersect([QueryToolSchema, v.object({ type: v.literal('query') })]),
      v.intersect([
        GoogleCalendarCreateEventToolSchema,
        v.object({ type: v.literal('google.calendar.event.create') }),
      ]),
      v.intersect([
        GoogleSheetsRowAppendToolSchema,
        v.object({ type: v.literal('google.sheets.row.append') }),
      ]),
      v.intersect([
        GoogleCalendarCheckAvailabilityToolSchema,
        v.object({ type: v.literal('google.calendar.availability.check') }),
      ]),
      v.intersect([
        SlackSendMessageToolSchema,
        v.object({ type: v.literal('slack.message.send') }),
      ]),
      v.intersect([SmsToolSchema, v.object({ type: v.literal('sms') })]),
      v.intersect([McpToolSchema, v.object({ type: v.literal('mcp') })]),
      v.intersect([
        GoHighLevelCalendarAvailabilityToolSchema,
        v.object({ type: v.literal('gohighlevel.calendar.availability.check') }),
      ]),
      v.intersect([
        GoHighLevelCalendarEventCreateToolSchema,
        v.object({ type: v.literal('gohighlevel.calendar.event.create') }),
      ]),
      v.intersect([
        GoHighLevelContactCreateToolSchema,
        v.object({ type: v.literal('gohighlevel.contact.create') }),
      ]),
      v.intersect([
        GoHighLevelContactGetToolSchema,
        v.object({ type: v.literal('gohighlevel.contact.get') }),
      ]),
      v.intersect([SipRequestToolSchema, v.object({ type: v.literal('sipRequest') })]),
      v.intersect([VoicemailToolSchema, v.object({ type: v.literal('voicemail') })]),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getToolId = os
  .route({ method: 'GET', path: '/tool/{id}', tags: ['Tools'], summary: 'Get Tool' })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.union([
      v.intersect([ApiRequestToolSchema, v.object({ type: v.literal('apiRequest') })]),
      v.intersect([CodeToolSchema, v.object({ type: v.literal('code') })]),
      v.intersect([DtmfToolSchema, v.object({ type: v.literal('dtmf') })]),
      v.intersect([EndCallToolSchema, v.object({ type: v.literal('endCall') })]),
      v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
      v.intersect([KnowledgeBaseToolSchema, v.object({ type: v.literal('knowledgeBase') })]),
      v.intersect([GhlToolSchema, v.object({ type: v.literal('GhlTool') })]),
      v.intersect([TransferCallToolSchema, v.object({ type: v.literal('transferCall') })]),
      v.intersect([HandoffToolSchema, v.object({ type: v.literal('handoff') })]),
      v.intersect([BashToolSchema, v.object({ type: v.literal('bash') })]),
      v.intersect([ComputerToolSchema, v.object({ type: v.literal('computer') })]),
      v.intersect([TextEditorToolSchema, v.object({ type: v.literal('textEditor') })]),
      v.intersect([QueryToolSchema, v.object({ type: v.literal('query') })]),
      v.intersect([
        GoogleCalendarCreateEventToolSchema,
        v.object({ type: v.literal('google.calendar.event.create') }),
      ]),
      v.intersect([
        GoogleSheetsRowAppendToolSchema,
        v.object({ type: v.literal('google.sheets.row.append') }),
      ]),
      v.intersect([
        GoogleCalendarCheckAvailabilityToolSchema,
        v.object({ type: v.literal('google.calendar.availability.check') }),
      ]),
      v.intersect([
        SlackSendMessageToolSchema,
        v.object({ type: v.literal('slack.message.send') }),
      ]),
      v.intersect([SmsToolSchema, v.object({ type: v.literal('sms') })]),
      v.intersect([McpToolSchema, v.object({ type: v.literal('mcp') })]),
      v.intersect([
        GoHighLevelCalendarAvailabilityToolSchema,
        v.object({ type: v.literal('gohighlevel.calendar.availability.check') }),
      ]),
      v.intersect([
        GoHighLevelCalendarEventCreateToolSchema,
        v.object({ type: v.literal('gohighlevel.calendar.event.create') }),
      ]),
      v.intersect([
        GoHighLevelContactCreateToolSchema,
        v.object({ type: v.literal('gohighlevel.contact.create') }),
      ]),
      v.intersect([
        GoHighLevelContactGetToolSchema,
        v.object({ type: v.literal('gohighlevel.contact.get') }),
      ]),
      v.intersect([SipRequestToolSchema, v.object({ type: v.literal('sipRequest') })]),
      v.intersect([VoicemailToolSchema, v.object({ type: v.literal('voicemail') })]),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteToolId = os
  .route({ method: 'DELETE', path: '/tool/{id}', tags: ['Tools'], summary: 'Delete Tool' })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.union([
      v.intersect([ApiRequestToolSchema, v.object({ type: v.literal('apiRequest') })]),
      v.intersect([CodeToolSchema, v.object({ type: v.literal('code') })]),
      v.intersect([DtmfToolSchema, v.object({ type: v.literal('dtmf') })]),
      v.intersect([EndCallToolSchema, v.object({ type: v.literal('endCall') })]),
      v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
      v.intersect([KnowledgeBaseToolSchema, v.object({ type: v.literal('knowledgeBase') })]),
      v.intersect([GhlToolSchema, v.object({ type: v.literal('GhlTool') })]),
      v.intersect([TransferCallToolSchema, v.object({ type: v.literal('transferCall') })]),
      v.intersect([HandoffToolSchema, v.object({ type: v.literal('handoff') })]),
      v.intersect([BashToolSchema, v.object({ type: v.literal('bash') })]),
      v.intersect([ComputerToolSchema, v.object({ type: v.literal('computer') })]),
      v.intersect([TextEditorToolSchema, v.object({ type: v.literal('textEditor') })]),
      v.intersect([QueryToolSchema, v.object({ type: v.literal('query') })]),
      v.intersect([
        GoogleCalendarCreateEventToolSchema,
        v.object({ type: v.literal('google.calendar.event.create') }),
      ]),
      v.intersect([
        GoogleSheetsRowAppendToolSchema,
        v.object({ type: v.literal('google.sheets.row.append') }),
      ]),
      v.intersect([
        GoogleCalendarCheckAvailabilityToolSchema,
        v.object({ type: v.literal('google.calendar.availability.check') }),
      ]),
      v.intersect([
        SlackSendMessageToolSchema,
        v.object({ type: v.literal('slack.message.send') }),
      ]),
      v.intersect([SmsToolSchema, v.object({ type: v.literal('sms') })]),
      v.intersect([McpToolSchema, v.object({ type: v.literal('mcp') })]),
      v.intersect([
        GoHighLevelCalendarAvailabilityToolSchema,
        v.object({ type: v.literal('gohighlevel.calendar.availability.check') }),
      ]),
      v.intersect([
        GoHighLevelCalendarEventCreateToolSchema,
        v.object({ type: v.literal('gohighlevel.calendar.event.create') }),
      ]),
      v.intersect([
        GoHighLevelContactCreateToolSchema,
        v.object({ type: v.literal('gohighlevel.contact.create') }),
      ]),
      v.intersect([
        GoHighLevelContactGetToolSchema,
        v.object({ type: v.literal('gohighlevel.contact.get') }),
      ]),
      v.intersect([SipRequestToolSchema, v.object({ type: v.literal('sipRequest') })]),
      v.intersect([VoicemailToolSchema, v.object({ type: v.literal('voicemail') })]),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchToolId = os
  .route({ method: 'PATCH', path: '/tool/{id}', tags: ['Tools'], summary: 'Update Tool' })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.union([
      v.intersect([ApiRequestToolSchema, v.object({ type: v.literal('apiRequest') })]),
      v.intersect([CodeToolSchema, v.object({ type: v.literal('code') })]),
      v.intersect([DtmfToolSchema, v.object({ type: v.literal('dtmf') })]),
      v.intersect([EndCallToolSchema, v.object({ type: v.literal('endCall') })]),
      v.intersect([FunctionToolSchema, v.object({ type: v.literal('function') })]),
      v.intersect([KnowledgeBaseToolSchema, v.object({ type: v.literal('knowledgeBase') })]),
      v.intersect([GhlToolSchema, v.object({ type: v.literal('GhlTool') })]),
      v.intersect([TransferCallToolSchema, v.object({ type: v.literal('transferCall') })]),
      v.intersect([HandoffToolSchema, v.object({ type: v.literal('handoff') })]),
      v.intersect([BashToolSchema, v.object({ type: v.literal('bash') })]),
      v.intersect([ComputerToolSchema, v.object({ type: v.literal('computer') })]),
      v.intersect([TextEditorToolSchema, v.object({ type: v.literal('textEditor') })]),
      v.intersect([QueryToolSchema, v.object({ type: v.literal('query') })]),
      v.intersect([
        GoogleCalendarCreateEventToolSchema,
        v.object({ type: v.literal('google.calendar.event.create') }),
      ]),
      v.intersect([
        GoogleSheetsRowAppendToolSchema,
        v.object({ type: v.literal('google.sheets.row.append') }),
      ]),
      v.intersect([
        GoogleCalendarCheckAvailabilityToolSchema,
        v.object({ type: v.literal('google.calendar.availability.check') }),
      ]),
      v.intersect([
        SlackSendMessageToolSchema,
        v.object({ type: v.literal('slack.message.send') }),
      ]),
      v.intersect([SmsToolSchema, v.object({ type: v.literal('sms') })]),
      v.intersect([McpToolSchema, v.object({ type: v.literal('mcp') })]),
      v.intersect([
        GoHighLevelCalendarAvailabilityToolSchema,
        v.object({ type: v.literal('gohighlevel.calendar.availability.check') }),
      ]),
      v.intersect([
        GoHighLevelCalendarEventCreateToolSchema,
        v.object({ type: v.literal('gohighlevel.calendar.event.create') }),
      ]),
      v.intersect([
        GoHighLevelContactCreateToolSchema,
        v.object({ type: v.literal('gohighlevel.contact.create') }),
      ]),
      v.intersect([
        GoHighLevelContactGetToolSchema,
        v.object({ type: v.literal('gohighlevel.contact.get') }),
      ]),
      v.intersect([SipRequestToolSchema, v.object({ type: v.literal('sipRequest') })]),
      v.intersect([VoicemailToolSchema, v.object({ type: v.literal('voicemail') })]),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
