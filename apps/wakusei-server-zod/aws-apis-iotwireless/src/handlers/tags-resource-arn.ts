import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ resourceArn: z.string().min(1).max(1011) }))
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
    z.object({
      resourceArn: z.string().min(1).max(1011),
      Tags: z
        .array(TagSchema)
        .min(0)
        .max(200)
        .meta({
          description:
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
        }),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
