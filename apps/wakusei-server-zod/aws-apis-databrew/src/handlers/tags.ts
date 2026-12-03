import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListTagsForResourceResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
} from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags/{ResourceArn}',
    description: 'Lists all the tags for a DataBrew resource. ',
    successDescription: 'Success',
  })
  .input(z.object({ ResourceArn: z.string().min(20).max(2048) }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{ResourceArn}',
    description:
      'Adds metadata tags to a DataBrew resource, such as a dataset, project, recipe, job, or schedule.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceArn: z.string().min(20).max(2048),
      Tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'One or more tags to be assigned to the resource.' }),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{ResourceArn}#tagKeys',
    description: 'Removes metadata tags from a DataBrew resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceArn: z.string().min(20).max(2048),
      tagKeys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagKeySchema).min(1).max(200),
      ),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
