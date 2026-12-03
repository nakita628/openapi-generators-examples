import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListTagsForResourceResponseSchema,
  StringSchema,
  TagResourceResponseSchema,
  UntagResourceResponseSchema,
} from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags/{resourceArn}',
    description: ' Returns a list of the tags that are assigned to a specified resource. ',
    successDescription: 'Success',
  })
  .input(v.object({ resourceArn: v.string() }))
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{resourceArn}',
    description: ' Use to assign one or more tags to a resource. ',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceArn: v.string(),
      tags: v.pipe(
        v.record(v.string(), StringSchema),
        v.description(' The list of tags that are added to the specified resource. '),
      ),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{resourceArn}#tagKeys',
    description: ' Use to remove one or more tags from a resource. ',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceArn: v.string(),
      tagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
