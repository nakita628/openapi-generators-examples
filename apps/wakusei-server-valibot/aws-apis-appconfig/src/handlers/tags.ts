import { os } from '@orpc/server'
import * as v from 'valibot'
import { ResourceTagsSchema, TagKeySchema, TagValueSchema } from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags/{ResourceArn}',
    description: 'Retrieves the list of key-value tags assigned to the resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceArn: v.pipe(
        v.string(),
        v.regex(
          /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
        ),
        v.minCodePoints(20),
        v.maxCodePoints(2048),
      ),
    }),
  )
  .output(ResourceTagsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{ResourceArn}',
    description:
      'Assigns metadata to an AppConfig resource. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define. You can specify a maximum of 50 tags for a resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceArn: v.pipe(
        v.string(),
        v.regex(
          /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
        ),
        v.minCodePoints(20),
        v.maxCodePoints(2048),
      ),
      Tags: v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'The key-value string map. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{ResourceArn}#tagKeys',
    description: 'Deletes a tag key and value from an AppConfig resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceArn: v.pipe(
        v.string(),
        v.regex(
          /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
        ),
        v.minCodePoints(20),
        v.maxCodePoints(2048),
      ),
      tagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagKeySchema),
        v.minLength(0),
        v.maxLength(50),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
