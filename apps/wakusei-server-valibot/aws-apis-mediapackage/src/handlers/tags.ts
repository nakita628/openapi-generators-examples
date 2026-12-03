import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTagsForResourceResponseSchema, StringSchema } from '../components'

export const getTagsResourceArn = os
  .route({ method: 'GET', path: '/tags/{resource-arn}', successDescription: 'Success' })
  .input(v.object({ 'resource-arn': v.string() }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{resource-arn}',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'resource-arn': v.string(),
      tags: v.pipe(v.record(v.string(), StringSchema), v.description('')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{resource-arn}#tagKeys',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'resource-arn': v.string(),
      tagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
