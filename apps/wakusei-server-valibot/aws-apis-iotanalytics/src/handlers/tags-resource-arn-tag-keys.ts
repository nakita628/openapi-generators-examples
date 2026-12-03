import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagKeySchema, UntagResourceResponseSchema } from '../components'

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags#resourceArn&tagKeys',
    description: 'Removes the given tags (metadata) from the resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      tagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagKeySchema),
        v.minLength(1),
        v.maxLength(50),
      ),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
