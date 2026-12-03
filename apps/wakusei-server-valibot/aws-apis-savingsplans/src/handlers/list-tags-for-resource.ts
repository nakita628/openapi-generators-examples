import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTagsForResourceResponseSchema } from '../components'

export const postListTagsForResource = os
  .route({
    method: 'POST',
    path: '/ListTagsForResource',
    description: 'Lists the tags for the specified resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
          ),
        ),
        v.description('The Amazon Resource Name (ARN) of the resource.'),
      ),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
