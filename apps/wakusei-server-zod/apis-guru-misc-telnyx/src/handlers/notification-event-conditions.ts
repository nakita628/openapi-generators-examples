import { os } from '@orpc/server'
import * as z from 'zod'
import { NotificationEventConditionSchema, PaginationMetaSchema } from '../components'

export const getNotificationEventConditions = os
  .route({
    method: 'GET',
    path: '/notification_event_conditions',
    tags: ['Notifications'],
    summary: 'List all Notifications Events Conditions',
    description: 'Returns a list of your notifications events conditions.',
    successDescription: 'Returns a list of notification event conditions available.',
  })
  .input(
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      'filter[associated_record_type][eq]': z
        .enum(['account', 'phone_number'])
        .meta({ examples: ['phone_number'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(NotificationEventConditionSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
