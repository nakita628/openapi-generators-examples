import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const pausedIncidentReportsRouter = t.router({
  getPausedIncidentReportsAlerts: t.procedure
    .input(
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        service_id: z
          .string()
          .meta({ examples: ['P123456'] })
          .exactOptional(),
        suspended_by: z.enum(['auto_pause', 'rules']).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          paused_incident_reporting_alerts: z
            .object({
              since: z
                .string()
                .meta({
                  description:
                    'The start of the date range over which the report data is represented.',
                })
                .exactOptional(),
              until: z
                .string()
                .meta({
                  description:
                    'The end of the date range over which the report data is represented.',
                })
                .exactOptional(),
              triggered_after_pause_alerts: z
                .array(
                  z.object({
                    id: z.string().meta({ description: 'The Alert ID' }).exactOptional(),
                    service_id: z
                      .string()
                      .meta({ description: "The Alert's Service ID" })
                      .exactOptional(),
                    created_at: z
                      .string()
                      .meta({ description: 'The date/time the Alert was created' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'An array of Alerts that were triggered after being paused.' })
                .exactOptional(),
              resolved_after_pause_alerts: z
                .array(
                  z.object({
                    id: z.string().meta({ description: 'The Alert ID' }).exactOptional(),
                    service_id: z
                      .string()
                      .meta({ description: "The Alert's Service ID" })
                      .exactOptional(),
                    created_at: z
                      .string()
                      .meta({ description: 'The date/time the Alert was created' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'An array of Alerts that were resolved after being paused.' })
                .exactOptional(),
            })
            .meta({
              description:
                'A list of the 5 most recent paused Alerts that weere triggered and 5 most recent Alerts that were reesolved before being triggerd.',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPausedIncidentReportsCounts: t.procedure
    .input(
      z.object({
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        service_id: z
          .string()
          .meta({ examples: ['P123456'] })
          .exactOptional(),
        suspended_by: z.enum(['auto_pause', 'rules']).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          paused_incident_reporting_counts: z
            .object({
              since: z
                .string()
                .meta({
                  description:
                    'The start of the date range over which the report data is represented.',
                })
                .exactOptional(),
              until: z
                .string()
                .meta({
                  description:
                    'The end of the date range over which the report data is represented.',
                })
                .exactOptional(),
              paused_count: z
                .number()
                .meta({
                  description: 'The total number of paused Alerts for the Account or Servce.',
                })
                .exactOptional(),
              triggered_after_pause_count: z
                .number()
                .meta({
                  description:
                    'The total number of paused Alerts for the Account or Service that were triggerd after being paused (non-transient Alerts).',
                })
                .exactOptional(),
              resolved_after_pause_count: z
                .number()
                .meta({
                  description:
                    'The total number of paused Alerts for the Account or Service that were resolved after being paused and not triggered (transient Alerts).',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'A representation of Alerts that were paused, triggered after pause, and resolved after pause.',
            })
            .exactOptional(),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
