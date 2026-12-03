import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagKeySchema } from '../components'

export const postTagsOperationUntagResource = os
  .route({
    method: 'POST',
    path: '/tags#operation=untag-resource',
    description: 'Untags the specified tags from the specified Amazon Chime SDK meeting resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      operation: v.literal('untag-resource'),
      ResourceARN: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
        v.description('The resource ARN.'),
      ),
      TagKeys: v.pipe(
        v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
        v.description('The tag keys.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
