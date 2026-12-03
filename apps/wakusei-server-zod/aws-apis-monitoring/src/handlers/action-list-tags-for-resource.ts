import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionListTagsForResource = os
  .route({
    method: 'GET',
    path: '/#Action=ListTagsForResource',
    description:
      'Displays the tags associated with a CloudWatch resource. Currently, alarms and Contributor Insights rules support tagging.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceARN: z.string().min(1).max(1024),
      Action: z.literal('ListTagsForResource'),
      Version: z.literal('2010-08-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#Action=ListTagsForResource',
    description:
      'Displays the tags associated with a CloudWatch resource. Currently, alarms and Contributor Insights rules support tagging.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ListTagsForResource'), Version: z.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
