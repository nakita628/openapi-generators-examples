import { os } from '@orpc/server'
import * as z from 'zod'
import { MessagingProfileHighLevelMetricsSchema, PaginationMetaSchema } from '../components'

export const getMessagingProfileMetrics = os
  .route({
    method: 'GET',
    path: '/messaging_profile_metrics',
    tags: ['Messaging Profiles'],
    summary: 'List messaging profile metrics',
    successDescription: 'Successful response with a list of messaging profile metrics.',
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
      id: z.uuid().exactOptional(),
      time_frame: z.enum(['1h', '3h', '24h', '3d', '7d', '30d']).default('24h').exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(MessagingProfileHighLevelMetricsSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
