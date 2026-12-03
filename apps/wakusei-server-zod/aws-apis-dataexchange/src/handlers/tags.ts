import { os } from '@orpc/server'
import * as z from 'zod'
import { ListTagsForResourceResponseSchema, StringSchema } from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags/{ResourceArn}',
    description: 'This operation lists the tags on the resource.',
    successDescription: 'Success',
  })
  .input(z.object({ ResourceArn: z.string() }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{ResourceArn}',
    description: 'This operation tags a resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceArn: z.string(),
      tags: z
        .record(z.string(), StringSchema)
        .meta({
          description: 'A label that consists of a customer-defined key and an optional value.',
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{ResourceArn}#tagKeys',
    description: 'This operation removes one or more tags from a resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceArn: z.string(),
      tagKeys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
