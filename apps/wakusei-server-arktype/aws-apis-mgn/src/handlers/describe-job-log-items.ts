import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeJobLogItemsResponseSchema } from '../components'

export const postDescribeJobLogItems = os
  .route({
    method: 'POST',
    path: '/DescribeJobLogItems',
    description: 'Retrieves detailed job log items with paging.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      jobID: type('string')
        .and(/^mgnjob-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
        .describe('Request to describe Job log job ID.'),
    }),
  )
  .output(DescribeJobLogItemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
