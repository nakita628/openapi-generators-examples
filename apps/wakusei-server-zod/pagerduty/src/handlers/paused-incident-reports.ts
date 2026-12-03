import { os } from '@orpc/server'
import * as z from 'zod'

export const getPausedIncidentReportsAlerts = os
  .route({
    method: 'GET',
    path: '/paused_incident_reports/alerts',
    tags: ['Paused Incident Reports'],
    summary: 'Get Paused Incident Reporting on Alerts',
    description:
      'Returns the 5 most recent alerts that were triggered after being paused and the 5 most recent alerts that were resolved after being paused for a given reporting period (maximum 6 months lookback period).  Note: This feature is currently available as part of the Event Intelligence package or Digital Operations plan only.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#paused-incident-reports)\n\nScoped OAuth requires: `incidents.read`\n',
    successDescription:
      'Paused Incident Reporting on Alerts for the Account or scoped to a Service.',
  })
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
                description: 'The end of the date range over which the report data is represented.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPausedIncidentReportsCounts = os
  .route({
    method: 'GET',
    path: '/paused_incident_reports/counts',
    tags: ['Paused Incident Reports'],
    summary: 'Get Paused Incident Reporting counts',
    description:
      'Returns reporting counts for paused Incident usage for a given reporting period (maximum 6 months lookback period).  Note: This feature is currently available as part of the Event Intelligence package or Digital Operations plan only.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#paused-incident-reports)\n\nScoped OAuth requires: `incidents.read`\n',
    successDescription: 'Paused Incident Reporting counts for the Account or scoped to a Service.',
  })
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
                description: 'The end of the date range over which the report data is represented.',
              })
              .exactOptional(),
            paused_count: z
              .number()
              .meta({ description: 'The total number of paused Alerts for the Account or Servce.' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
