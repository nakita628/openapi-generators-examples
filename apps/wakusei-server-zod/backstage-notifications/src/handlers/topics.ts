import { os } from '@orpc/server'
import * as z from 'zod'
import { GetTopicsResponseSchema, NotificationSeveritySchema } from '../components'

export const getTopics = os
  .route({
    method: 'GET',
    path: '/topics',
    description: 'List notification topics that the user has received notifications on.',
    successDescription: 'The list of topics.',
  })
  .input(
    z.object({
      search: z.string().exactOptional(),
      read: z.enum(['true', 'false']).exactOptional(),
      saved: z.enum(['true', 'false']).exactOptional(),
      createdAfter: z.string().exactOptional(),
      minimumSeverity: NotificationSeveritySchema.exactOptional(),
    }),
  )
  .output(GetTopicsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
