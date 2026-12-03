import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListTagsForResourceResultSchema,
  TagKeySchema,
  TagResourceResultSchema,
  TagValueSchema,
  UntagResourceResultSchema,
} from '../components'

export const getTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/tags/{resourceArn}',
    description: " The ListTagsForResource API allows you to return a resource's tags. ",
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceArn: v.pipe(
        v.string(),
        v.regex(/^arn:aws:honeycode:.+:[0-9]{12}:.+:.+$/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
    }),
  )
  .output(ListTagsForResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{resourceArn}',
    description:
      ' The TagResource API allows you to add tags to an ARN-able resource. Resource includes workbook, table, screen and screen-automation. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceArn: v.pipe(
        v.string(),
        v.regex(/^arn:aws:honeycode:.+:[0-9]{12}:.+:.+$/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      tags: v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('A string to string map representing tags'),
      ),
    }),
  )
  .output(TagResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{resourceArn}#tagKeys',
    description:
      ' The UntagResource API allows you to removes tags from an ARN-able resource. Resource includes workbook, table, screen and screen-automation. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceArn: v.pipe(
        v.string(),
        v.regex(/^arn:aws:honeycode:.+:[0-9]{12}:.+:.+$/),
        v.minCodePoints(1),
        v.maxCodePoints(256),
      ),
      tagKeys: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
          v.maxLength(100),
        ),
        v.description('A list of tag keys'),
      ),
    }),
  )
  .output(UntagResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
