import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagResourceResponseSchema, TagSchema } from '../components'

export const postTags = os
  .route({
    method: 'POST',
    path: '/tags',
    description:
      '<p>Adds to or modifies the tags of the given resource. Tags are metadata which can be used to manage a resource.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">TagResource</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceArn: v.pipe(v.string(), v.description('The ARN of the resource.')),
      tags: v.pipe(v.array(TagSchema), v.description('The new or modified tags for the resource.')),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
