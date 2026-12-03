import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'time_zone?': type('string'),
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'is_overview?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include[]?': type("'incidents' | 'services' | 'channels' | 'teams'"),
      'team_ids[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    }),
  )
  .output(
    type(PaginationSchema).and(
      type({
        log_entries: type(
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
                                    type(AcknowledgeLogEntrySchema).or(AnnotateLogEntrySchema),
                                  ).or(AssignLogEntrySchema),
                                ).or(DelegateLogEntrySchema),
                              ).or(EscalateLogEntrySchema),
                            ).or(ExhaustEscalationPathLogEntrySchema),
                          ).or(NotifyLogEntrySchema),
                        ).or(ReachAckLimitLogEntrySchema),
                      ).or(ReachTriggerLimitLogEntrySchema),
                    ).or(RepeatEscalationPathLogEntrySchema),
                  ).or(ResolveLogEntrySchema),
                ).or(SnoozeLogEntrySchema),
              ).or(TriggerLogEntrySchema),
            ).or(UnacknowledgeLogEntrySchema),
          ).or(UrgencyChangeLogEntrySchema),
        ).array(),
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
    type({
      id: type('string'),
      'time_zone?': type('string'),
      'include[]?': type("'incidents' | 'services' | 'channels' | 'teams'"),
    }),
  )
  .output(
    type({
      log_entry: type(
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
                              type(type(AcknowledgeLogEntrySchema).or(AnnotateLogEntrySchema)).or(
                                AssignLogEntrySchema,
                              ),
                            ).or(DelegateLogEntrySchema),
                          ).or(EscalateLogEntrySchema),
                        ).or(ExhaustEscalationPathLogEntrySchema),
                      ).or(NotifyLogEntrySchema),
                    ).or(ReachAckLimitLogEntrySchema),
                  ).or(ReachTriggerLimitLogEntrySchema),
                ).or(RepeatEscalationPathLogEntrySchema),
              ).or(ResolveLogEntrySchema),
            ).or(SnoozeLogEntrySchema),
          ).or(TriggerLogEntrySchema),
        ).or(UnacknowledgeLogEntrySchema),
      ).or(UrgencyChangeLogEntrySchema),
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
    type({
      id: type('string'),
      channel: type({
        details: type('string').describe('New channel details'),
        type: type("'web_trigger' | 'mobile'").describe(
          'Channel type. Cannot be changed and must match the present value.',
        ),
      }).describe('The parameters to update.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
