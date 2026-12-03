import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionListTagsForResource = os
  .route({
    method: 'GET',
    path: '/#Action=ListTagsForResource',
    description:
      'Displays the tags associated with a CloudWatch resource. Currently, alarms and Contributor Insights rules support tagging.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceARN: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      Action: v.literal('ListTagsForResource'),
      Version: v.literal('2010-08-01'),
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
  .input(v.object({ Action: v.literal('ListTagsForResource'), Version: v.literal('2010-08-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
