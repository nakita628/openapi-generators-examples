import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTagsForResourceResponseSchema } from '../components'

export const postListTagsForResource = os
  .route({
    method: 'POST',
    path: '/ListTagsForResource',
    description:
      'Returns a list of tags that are applied to the specified Amazon Web Services X-Ray group or sampling rule.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      NextToken: v.optional(v.string()),
      ResourceARN: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
        v.description('The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.'),
      ),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
