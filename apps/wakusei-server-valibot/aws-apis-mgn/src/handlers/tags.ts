import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTagsForResourceResponseSchema, TagKeySchema, TagValueSchema } from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags/{resourceArn}',
    description: 'List all tags for your Application Migration Service resources.',
    successDescription: 'Success',
  })
  .input(v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)) }))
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
    v.object({
      resourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      tags: v.pipe(v.record(v.string(), TagValueSchema), v.description('Tag resource by Tags.')),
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
    v.object({
      resourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      tagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagKeySchema),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
