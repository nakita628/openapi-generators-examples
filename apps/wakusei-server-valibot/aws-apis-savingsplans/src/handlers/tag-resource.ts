import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagResourceResponseSchema, TagValueSchema } from '../components'

export const postTagResource = os
  .route({
    method: 'POST',
    path: '/TagResource',
    description: 'Adds the specified tags to the specified resource.',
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
      tags: v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'One or more tags. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        ),
      ),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
