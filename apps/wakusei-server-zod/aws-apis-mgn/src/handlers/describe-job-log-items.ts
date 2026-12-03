import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeJobLogItemsResponseSchema } from '../components'

export const postDescribeJobLogItems = os
  .route({
    method: 'POST',
    path: '/DescribeJobLogItems',
    description: 'Retrieves detailed job log items with paging.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      jobID: z
        .string()
        .regex(/^mgnjob-[0-9a-zA-Z]{17}$/)
        .length(24)
        .meta({ description: 'Request to describe Job log job ID.' }),
    }),
  )
  .output(DescribeJobLogItemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
