import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

export const postTagsOperationTagResource = os
  .route({
    method: 'POST',
    path: '/tags#operation=tag-resource',
    description: 'Applies the specified tags to the specified Amazon Chime SDK meeting resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      operation: v.literal('tag-resource'),
      ResourceARN: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
        v.description('The resource ARN.'),
      ),
      Tags: v.pipe(
        v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
        v.description('The tag key-value pairs.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
