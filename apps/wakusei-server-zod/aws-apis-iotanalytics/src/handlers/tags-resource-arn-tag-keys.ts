import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      resourceArn: z.string().min(20).max(2048),
      tagKeys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagKeySchema).min(1).max(50),
      ),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
