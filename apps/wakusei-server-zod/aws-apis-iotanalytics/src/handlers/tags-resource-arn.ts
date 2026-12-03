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
    description: 'Lists the tags (metadata) that you have assigned to the resource.',
    successDescription: 'Success',
  })
  .input(z.object({ resourceArn: z.string().min(20).max(2048) }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags#resourceArn',
    description:
      'Adds to or modifies the tags of the given resource. Tags are metadata that can be used to manage a resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceArn: z.string().min(20).max(2048),
      tags: z
        .array(TagSchema)
        .min(1)
        .max(50)
        .meta({ description: 'The new or modified tags for the resource.' }),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
