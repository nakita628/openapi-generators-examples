import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ResourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
      TagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagKeySchema),
      ),
      Action: v.literal('UntagResource'),
      Version: v.literal('2010-03-31'),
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
  .input(v.object({ Action: v.literal('UntagResource'), Version: v.literal('2010-03-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
