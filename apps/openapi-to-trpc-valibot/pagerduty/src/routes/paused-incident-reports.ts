import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const pausedIncidentReportsRouter = t.router({
  getPausedIncidentReportsAlerts: t.procedure
    .input(
      v.partial(
        v.object({
          since: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          until: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          service_id: v.pipe(v.string(), v.metadata({ examples: ['P123456'] })),
          suspended_by: v.picklist(['auto_pause', 'rules']),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            paused_incident_reporting_alerts: v.pipe(
              v.partial(
                v.object({
                  since: v.pipe(
                    v.string(),
                    v.description(
                      'The start of the date range over which the report data is represented.',
                    ),
                  ),
                  until: v.pipe(
                    v.string(),
                    v.description(
                      'The end of the date range over which the report data is represented.',
                    ),
                  ),
                  triggered_after_pause_alerts: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          id: v.pipe(v.string(), v.description('The Alert ID')),
                          service_id: v.pipe(v.string(), v.description("The Alert's Service ID")),
                          created_at: v.pipe(
                            v.string(),
                            v.description('The date/time the Alert was created'),
                          ),
                        }),
                      ),
                    ),
                    v.description('An array of Alerts that were triggered after being paused.'),
                  ),
                  resolved_after_pause_alerts: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          id: v.pipe(v.string(), v.description('The Alert ID')),
                          service_id: v.pipe(v.string(), v.description("The Alert's Service ID")),
                          created_at: v.pipe(
                            v.string(),
                            v.description('The date/time the Alert was created'),
                          ),
                        }),
                      ),
                    ),
                    v.description('An array of Alerts that were resolved after being paused.'),
                  ),
                }),
              ),
              v.description(
                'A list of the 5 most recent paused Alerts that weere triggered and 5 most recent Alerts that were reesolved before being triggerd.',
              ),
            ),
          }),
        ),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPausedIncidentReportsCounts: t.procedure
    .input(
      v.partial(
        v.object({
          since: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          until: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          service_id: v.pipe(v.string(), v.metadata({ examples: ['P123456'] })),
          suspended_by: v.picklist(['auto_pause', 'rules']),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            paused_incident_reporting_counts: v.pipe(
              v.partial(
                v.object({
                  since: v.pipe(
                    v.string(),
                    v.description(
                      'The start of the date range over which the report data is represented.',
                    ),
                  ),
                  until: v.pipe(
                    v.string(),
                    v.description(
                      'The end of the date range over which the report data is represented.',
                    ),
                  ),
                  paused_count: v.pipe(
                    v.number(),
                    v.description('The total number of paused Alerts for the Account or Servce.'),
                  ),
                  triggered_after_pause_count: v.pipe(
                    v.number(),
                    v.description(
                      'The total number of paused Alerts for the Account or Service that were triggerd after being paused (non-transient Alerts).',
                    ),
                  ),
                  resolved_after_pause_count: v.pipe(
                    v.number(),
                    v.description(
                      'The total number of paused Alerts for the Account or Service that were resolved after being paused and not triggered (transient Alerts).',
                    ),
                  ),
                }),
              ),
              v.description(
                'A representation of Alerts that were paused, triggered after pause, and resolved after pause.',
              ),
            ),
          }),
        ),
        v.description(''),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
