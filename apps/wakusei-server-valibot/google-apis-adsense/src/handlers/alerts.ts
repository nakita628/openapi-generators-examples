import { os } from '@orpc/server'
import * as v from 'valibot'
import { AlertsSchema } from '../components'

export const getAlerts = os
  .route({
    method: 'GET',
    path: '/alerts',
    tags: ['alerts'],
    description: 'List the alerts for this AdSense account.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      alt: v.optional(v.picklist(['csv', 'json'])),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      locale: v.optional(v.string()),
    }),
  )
  .output(AlertsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAlertsAlertId = os
  .route({
    method: 'DELETE',
    path: '/alerts/{alertId}',
    tags: ['alerts'],
    description: "Dismiss (delete) the specified alert from the publisher's AdSense account.",
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      alertId: v.string(),
      alt: v.optional(v.picklist(['csv', 'json'])),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
