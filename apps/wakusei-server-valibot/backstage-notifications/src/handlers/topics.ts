import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetTopicsResponseSchema, NotificationSeveritySchema } from '../components'

export const getTopics = os
  .route({
    method: 'GET',
    path: '/topics',
    description: 'List notification topics that the user has received notifications on.',
    successDescription: 'The list of topics.',
  })
  .input(
    v.object({
      search: v.optional(v.string()),
      read: v.optional(v.picklist(['true', 'false'])),
      saved: v.optional(v.picklist(['true', 'false'])),
      createdAfter: v.optional(v.string()),
      minimumSeverity: v.optional(NotificationSeveritySchema),
    }),
  )
  .output(GetTopicsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
