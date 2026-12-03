import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      time_zone: v.optional(v.string()),
      since: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      until: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      is_overview: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      'include[]': v.optional(v.picklist(['incidents', 'services', 'channels', 'teams'])),
      'team_ids[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      PaginationSchema,
      v.object({
        log_entries: v.array(
          v.union([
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
    ]),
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
    v.object({
      id: v.string(),
      time_zone: v.optional(v.string()),
      'include[]': v.optional(v.picklist(['incidents', 'services', 'channels', 'teams'])),
    }),
  )
  .output(
    v.object({
      log_entry: v.union([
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
    v.object({
      id: v.string(),
      channel: v.pipe(
        v.object({
          details: v.pipe(v.string(), v.description('New channel details')),
          type: v.pipe(
            v.picklist(['web_trigger', 'mobile']),
            v.description('Channel type. Cannot be changed and must match the present value.'),
          ),
        }),
        v.description('The parameters to update.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
