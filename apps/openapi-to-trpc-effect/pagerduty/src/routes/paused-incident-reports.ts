import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const pausedIncidentReportsRouter = t.router({
  getPausedIncidentReportsAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          service_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['P123456'] }),
          ),
          suspended_by: Schema.optionalKey(Schema.Literals(['auto_pause', 'rules'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paused_incident_reporting_alerts: Schema.optionalKey(
            Schema.Struct({
              since: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The start of the date range over which the report data is represented.',
                }),
              ),
              until: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The end of the date range over which the report data is represented.',
                }),
              ),
              triggered_after_pause_alerts: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The Alert ID' })),
                    service_id: Schema.optionalKey(
                      Schema.String.annotate({ description: "The Alert's Service ID" }),
                    ),
                    created_at: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The date/time the Alert was created',
                      }),
                    ),
                  }),
                ).annotate({
                  description: 'An array of Alerts that were triggered after being paused.',
                }),
              ),
              resolved_after_pause_alerts: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'The Alert ID' })),
                    service_id: Schema.optionalKey(
                      Schema.String.annotate({ description: "The Alert's Service ID" }),
                    ),
                    created_at: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The date/time the Alert was created',
                      }),
                    ),
                  }),
                ).annotate({
                  description: 'An array of Alerts that were resolved after being paused.',
                }),
              ),
            }).annotate({
              description:
                'A list of the 5 most recent paused Alerts that weere triggered and 5 most recent Alerts that were reesolved before being triggerd.',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPausedIncidentReportsCounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          service_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['P123456'] }),
          ),
          suspended_by: Schema.optionalKey(Schema.Literals(['auto_pause', 'rules'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paused_incident_reporting_counts: Schema.optionalKey(
            Schema.Struct({
              since: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The start of the date range over which the report data is represented.',
                }),
              ),
              until: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The end of the date range over which the report data is represented.',
                }),
              ),
              paused_count: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The total number of paused Alerts for the Account or Servce.',
                }),
              ),
              triggered_after_pause_count: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The total number of paused Alerts for the Account or Service that were triggerd after being paused (non-transient Alerts).',
                }),
              ),
              resolved_after_pause_count: Schema.optionalKey(
                Schema.Number.annotate({
                  description:
                    'The total number of paused Alerts for the Account or Service that were resolved after being paused and not triggered (transient Alerts).',
                }),
              ),
            }).annotate({
              description:
                'A representation of Alerts that were paused, triggered after pause, and resolved after pause.',
            }),
          ),
        }).annotate({ description: '' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
