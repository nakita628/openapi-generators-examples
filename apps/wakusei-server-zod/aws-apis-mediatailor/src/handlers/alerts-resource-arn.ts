import { os } from '@orpc/server'
import * as z from 'zod'
import { ListAlertsResponseSchema } from '../components'

export const getAlertsResourceArn = os
  .route({
    method: 'GET',
    path: '/alerts#resourceArn',
    description:
      'Lists the alerts that are associated with a MediaTailor channel assembly resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      resourceArn: z.string(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListAlertsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
