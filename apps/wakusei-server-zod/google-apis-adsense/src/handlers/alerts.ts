import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      locale: z.string().exactOptional(),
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
    z.object({
      alertId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
