import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeJobLogItemsResponseSchema } from '../components'

export const postDescribeJobLogItems = os
  .route({
    method: 'POST',
    path: '/DescribeJobLogItems',
    description: 'Retrieves detailed job log items with paging.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      jobID: v.pipe(
        v.pipe(v.string(), v.regex(/^mgnjob-[0-9a-zA-Z]{17}$/), v.codePoints(24)),
        v.description('Request to describe Job log job ID.'),
      ),
    }),
  )
  .output(DescribeJobLogItemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
