import { os } from '@orpc/server'
import * as z from 'zod'
import { TagKeySchema, UntagResourceResponseSchema } from '../components'

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags#resourceArn&tagKeys',
    description: 'Removes one or more tags from a resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceArn: z.string().min(1).max(1011),
      tagKeys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagKeySchema).min(0).max(200),
      ),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
