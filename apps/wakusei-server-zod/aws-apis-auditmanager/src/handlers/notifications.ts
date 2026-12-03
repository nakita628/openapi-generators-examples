import { os } from '@orpc/server'
import * as z from 'zod'
import { ListNotificationsResponseSchema } from '../components'

export const getNotifications = os
  .route({
    method: 'GET',
    path: '/notifications',
    description: ' Returns a list of all Audit Manager notifications. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z
        .string()
        .regex(/^[A-Za-z0-9+\/=]*$/)
        .min(1)
        .max(1000)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .meta({ description: 'Max results in the page.' })
        .exactOptional(),
    }),
  )
  .output(ListNotificationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
