import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringSchema, TagsSchema } from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags/{resource_arn}',
    description: 'Gets the Tags collection for a given resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      resource_arn: type('string'),
      'position?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      resource_arn: type('string'),
      tags: type({ '[string]': StringSchema }).describe(
        'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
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
    type({
      resource_arn: type('string'),
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
