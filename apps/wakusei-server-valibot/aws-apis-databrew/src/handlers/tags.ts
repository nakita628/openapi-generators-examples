import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ ResourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)) }))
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
    v.object({
      ResourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      Tags: v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('One or more tags to be assigned to the resource.'),
      ),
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
    v.object({
      ResourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      tagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagKeySchema),
        v.minLength(1),
        v.maxLength(200),
      ),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
