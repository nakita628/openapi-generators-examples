import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'service_id?': type('string'),
      'suspended_by?': type("'auto_pause' | 'rules'"),
    }),
  )
  .output(
    type({
      'paused_incident_reporting_alerts?': type({
        'since?': type('string').describe(
          'The start of the date range over which the report data is represented.',
        ),
        'until?': type('string').describe(
          'The end of the date range over which the report data is represented.',
        ),
        'triggered_after_pause_alerts?': type(
          type({
            'id?': type('string').describe('The Alert ID'),
            'service_id?': type('string').describe("The Alert's Service ID"),
            'created_at?': type('string').describe('The date/time the Alert was created'),
          }),
        )
          .array()
          .describe('An array of Alerts that were triggered after being paused.'),
        'resolved_after_pause_alerts?': type(
          type({
            'id?': type('string').describe('The Alert ID'),
            'service_id?': type('string').describe("The Alert's Service ID"),
            'created_at?': type('string').describe('The date/time the Alert was created'),
          }),
        )
          .array()
          .describe('An array of Alerts that were resolved after being paused.'),
      }).describe(
        'A list of the 5 most recent paused Alerts that weere triggered and 5 most recent Alerts that were reesolved before being triggerd.',
      ),
    }).describe(''),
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
    type({
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'service_id?': type('string'),
      'suspended_by?': type("'auto_pause' | 'rules'"),
    }),
  )
  .output(
    type({
      'paused_incident_reporting_counts?': type({
        'since?': type('string').describe(
          'The start of the date range over which the report data is represented.',
        ),
        'until?': type('string').describe(
          'The end of the date range over which the report data is represented.',
        ),
        'paused_count?': type('number').describe(
          'The total number of paused Alerts for the Account or Servce.',
        ),
        'triggered_after_pause_count?': type('number').describe(
          'The total number of paused Alerts for the Account or Service that were triggerd after being paused (non-transient Alerts).',
        ),
        'resolved_after_pause_count?': type('number').describe(
          'The total number of paused Alerts for the Account or Service that were resolved after being paused and not triggered (transient Alerts).',
        ),
      }).describe(
        'A representation of Alerts that were paused, triggered after pause, and resolved after pause.',
      ),
    }).describe(''),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
