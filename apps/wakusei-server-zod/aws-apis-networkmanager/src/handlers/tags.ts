import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListTagsForResourceResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagSchema,
  UntagResourceResponseSchema,
} from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags/{resourceArn}',
    description: 'Lists the tags for a specified resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceArn: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(1500),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{resourceArn}',
    description: 'Tags a specified resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceArn: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(1500),
      Tags: z
        .array(TagSchema)
        .meta({ description: 'The tags to apply to the specified resource.' }),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{resourceArn}#tagKeys',
    description: 'Removes tags from a specified resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceArn: z
        .string()
        .regex(/[\s\S]*/)
        .min(0)
        .max(1500),
      tagKeys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagKeySchema),
      ),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
