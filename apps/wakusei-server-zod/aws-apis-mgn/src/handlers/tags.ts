import { os } from '@orpc/server'
import * as z from 'zod'
import { ListTagsForResourceResponseSchema, TagKeySchema, TagValueSchema } from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags/{resourceArn}',
    description: 'List all tags for your Application Migration Service resources.',
    successDescription: 'Success',
  })
  .input(z.object({ resourceArn: z.string().min(20).max(2048) }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{resourceArn}',
    description:
      'Adds or overwrites only the specified tags for the specified Application Migration Service resource or resources. When you specify an existing tag key, the value is overwritten with the new value. Each resource can have a maximum of 50 tags. Each tag consists of a key and optional value.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceArn: z.string().min(20).max(2048),
      tags: z.record(z.string(), TagValueSchema).meta({ description: 'Tag resource by Tags.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{resourceArn}#tagKeys',
    description:
      'Deletes the specified set of tags from the specified set of Application Migration Service resources.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceArn: z.string().min(20).max(2048),
      tagKeys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagKeySchema),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
