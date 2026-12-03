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
    description: 'Retrieves the list of tags for an IoT Greengrass resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceArn: v.pipe(
        v.string(),
        v.regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):(components|deployments|coreDevices):.*/),
      ),
    }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/tags/{resourceArn}',
    description:
      "Adds tags to an IoT Greengrass resource. If a tag already exists for the resource, this operation updates the tag's value.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceArn: v.pipe(
        v.string(),
        v.regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):(components|deployments|coreDevices):.*/),
      ),
      tags: v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(
          'A list of key-value pairs that contain metadata for the resource. For more information, see <a href="https://docs.aws.amazon.com/greengrass/v2/developerguide/tag-resources.html">Tag your resources</a> in the <i>IoT Greengrass V2 Developer Guide</i>.',
        ),
      ),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/tags/{resourceArn}#tagKeys',
    description: 'Removes a tag from an IoT Greengrass resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceArn: v.pipe(
        v.string(),
        v.regex(/arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):(components|deployments|coreDevices):.*/),
      ),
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
