import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema, TagsSchema } from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags/{resource_arn}',
    description: 'Gets the Tags collection for a given resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      resource_arn: z.string(),
      position: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      resource_arn: z.string(),
      tags: z
        .record(z.string(), StringSchema)
        .meta({
          description:
            'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        }),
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
    z.object({
      resource_arn: z.string(),
      tagKeys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
