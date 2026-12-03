import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListTagsForResourceResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
} from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags/{resourceArn}',
    description: 'Returns all tags for a specified Amazon QLDB resource.',
    successDescription: 'Success',
  })
  .input(v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(1600)) }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{resourceArn}',
    description:
      '<p>Adds one or more tags to a specified Amazon QLDB resource.</p> <p>A resource can have up to 50 tags. If you try to create more than 50 tags for a resource, your request fails and returns an error.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(1600)),
      Tags: v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'The key-value pairs to add as tags to the specified QLDB resource. Tag keys are case sensitive. If you specify a key that already exists for the resource, your request fails and returns an error. Tag values are case sensitive and can be null.',
        ),
      ),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{resourceArn}#tagKeys',
    description:
      'Removes one or more tags from a specified Amazon QLDB resource. You can specify up to 50 tag keys to remove.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(1600)),
      tagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagKeySchema),
        v.minLength(0),
        v.maxLength(200),
      ),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
