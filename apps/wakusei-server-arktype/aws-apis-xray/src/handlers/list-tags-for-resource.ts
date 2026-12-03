import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'NextToken?': type('string'),
      ResourceARN: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1011 || ctx.mustBe('at most 1011 characters'))
        .describe('The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.'),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
