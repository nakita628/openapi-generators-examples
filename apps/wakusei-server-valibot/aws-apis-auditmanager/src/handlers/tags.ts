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
    path: '/tags/{resourceArn}',
    description: ' Returns a list of tags for the specified resource in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceArn: v.pipe(
        v.string(),
        v.regex(/^arn:.*:auditmanager:.*/),
        v.minCodePoints(20),
        v.maxCodePoints(2048),
      ),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{resourceArn}',
    description: ' Tags the specified resource in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceArn: v.pipe(
        v.string(),
        v.regex(/^arn:.*:auditmanager:.*/),
        v.minCodePoints(20),
        v.maxCodePoints(2048),
      ),
      tags: v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(' The tags that are associated with the resource. '),
      ),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{resourceArn}#tagKeys',
    description: ' Removes a tag from a resource in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceArn: v.pipe(
        v.string(),
        v.regex(/^arn:.*:auditmanager:.*/),
        v.minCodePoints(20),
        v.maxCodePoints(2048),
      ),
      tagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagKeySchema),
        v.minLength(1),
        v.maxLength(50),
      ),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
