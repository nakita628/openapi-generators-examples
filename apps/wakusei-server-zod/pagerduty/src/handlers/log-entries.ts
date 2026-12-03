import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AcknowledgeLogEntrySchema,
  AnnotateLogEntrySchema,
  AssignLogEntrySchema,
  DelegateLogEntrySchema,
  EscalateLogEntrySchema,
  ExhaustEscalationPathLogEntrySchema,
  NotifyLogEntrySchema,
  PaginationSchema,
  ReachAckLimitLogEntrySchema,
  ReachTriggerLimitLogEntrySchema,
  RepeatEscalationPathLogEntrySchema,
  ResolveLogEntrySchema,
  SnoozeLogEntrySchema,
  TriggerLogEntrySchema,
  UnacknowledgeLogEntrySchema,
  UrgencyChangeLogEntrySchema,
} from '../components'

export const getLogEntries = os
  .route({
    method: 'GET',
    path: '/log_entries',
    tags: ['Log Entries'],
    summary: 'List log entries',
    description:
      'List all of the incident log entries across the entire account.\n\nA log of all the events that happen to an Incident, and these are exposed as Log Entries.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#log-entries)\n\nScoped OAuth requires: `incidents.read`\n',
    successDescription: 'A paginated array of log entries.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
      time_zone: z.string().exactOptional(),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      until: z.iso.datetime({ offset: true }).exactOptional(),
      is_overview: z.stringbool().default(false).exactOptional(),
      'include[]': z.enum(['incidents', 'services', 'channels', 'teams']).exactOptional(),
      'team_ids[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      PaginationSchema,
      z.object({
        log_entries: z.array(
          z.xor([
            AcknowledgeLogEntrySchema,
            AnnotateLogEntrySchema,
            AssignLogEntrySchema,
            DelegateLogEntrySchema,
            EscalateLogEntrySchema,
            ExhaustEscalationPathLogEntrySchema,
            NotifyLogEntrySchema,
            ReachAckLimitLogEntrySchema,
            ReachTriggerLimitLogEntrySchema,
            RepeatEscalationPathLogEntrySchema,
            ResolveLogEntrySchema,
            SnoozeLogEntrySchema,
            TriggerLogEntrySchema,
            UnacknowledgeLogEntrySchema,
            UrgencyChangeLogEntrySchema,
          ]),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogEntriesId = os
  .route({
    method: 'GET',
    path: '/log_entries/{id}',
    tags: ['Log Entries'],
    summary: 'Get a log entry',
    description:
      'Get details for a specific incident log entry. This method provides additional information you can use to get at raw event data.\n\nA log of all the events that happen to an Incident, and these are exposed as Log Entries.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#log-entries)\n\nScoped OAuth requires: `incidents.read`\n',
    successDescription: 'A single log entry.',
  })
  .input(
    z.object({
      id: z.string(),
      time_zone: z.string().exactOptional(),
      'include[]': z.enum(['incidents', 'services', 'channels', 'teams']).exactOptional(),
    }),
  )
  .output(
    z.object({
      log_entry: z.xor([
        AcknowledgeLogEntrySchema,
        AnnotateLogEntrySchema,
        AssignLogEntrySchema,
        DelegateLogEntrySchema,
        EscalateLogEntrySchema,
        ExhaustEscalationPathLogEntrySchema,
        NotifyLogEntrySchema,
        ReachAckLimitLogEntrySchema,
        ReachTriggerLimitLogEntrySchema,
        RepeatEscalationPathLogEntrySchema,
        ResolveLogEntrySchema,
        SnoozeLogEntrySchema,
        TriggerLogEntrySchema,
        UnacknowledgeLogEntrySchema,
        UrgencyChangeLogEntrySchema,
      ]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLogEntriesIdChannel = os
  .route({
    method: 'PUT',
    path: '/log_entries/{id}/channel',
    tags: ['Log Entries'],
    summary: 'Update log entry channel information.',
    description:
      'Update an existing incident log entry channel.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#log-entries)\n\nScoped OAuth requires: `incidents.write`\n',
    successStatus: 202,
    successDescription: 'The channel information modification was accepted.',
  })
  .input(
    z.object({
      id: z.string(),
      channel: z
        .object({
          details: z.string().meta({ description: 'New channel details' }),
          type: z
            .enum(['web_trigger', 'mobile'])
            .meta({
              description: 'Channel type. Cannot be changed and must match the present value.',
            }),
        })
        .meta({ description: 'The parameters to update.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
