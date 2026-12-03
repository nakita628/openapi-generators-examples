import { os } from '@orpc/server'
import * as z from 'zod'
import { TagKeySchema } from '../components'

export const getActionUntagResource = os
  .route({
    method: 'GET',
    path: '/#Action=UntagResource',
    description:
      'Remove tags from the specified Amazon SNS topic. For an overview, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-tags.html">Amazon SNS Tags</a> in the <i>Amazon SNS Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceArn: z.string().min(1).max(1011),
      TagKeys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagKeySchema),
      ),
      Action: z.literal('UntagResource'),
      Version: z.literal('2010-03-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUntagResource = os
  .route({
    method: 'POST',
    path: '/#Action=UntagResource',
    description:
      'Remove tags from the specified Amazon SNS topic. For an overview, see <a href="https://docs.aws.amazon.com/sns/latest/dg/sns-tags.html">Amazon SNS Tags</a> in the <i>Amazon SNS Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('UntagResource'), Version: z.literal('2010-03-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
