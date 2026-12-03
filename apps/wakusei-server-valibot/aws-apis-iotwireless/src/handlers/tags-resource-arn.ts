import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListTagsForResourceResponseSchema,
  TagResourceResponseSchema,
  TagSchema,
} from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags#resourceArn',
    description: 'Lists the tags (metadata) you have assigned to the resource.',
    successDescription: 'Success',
  })
  .input(v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)) }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags#resourceArn',
    description: 'Adds a tag to a resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
      Tags: v.pipe(
        v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
        v.description(
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
        ),
      ),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
