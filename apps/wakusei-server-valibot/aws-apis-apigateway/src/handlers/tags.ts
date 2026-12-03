import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema, TagsSchema } from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags/{resource_arn}',
    description: 'Gets the Tags collection for a given resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      resource_arn: v.string(),
      position: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(TagsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTagsResourceArn = os
  .route({
    method: 'PUT',
    path: '/tags/{resource_arn}',
    description: 'Adds or updates a tag on a given resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      resource_arn: v.string(),
      tags: v.pipe(
        v.record(v.string(), StringSchema),
        v.description(
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{resource_arn}#tagKeys',
    description: 'Removes a tag from a given resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      resource_arn: v.string(),
      tagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
