import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagKeySchema, UntagResourceResponseSchema } from '../components'

export const postUntag = os
  .route({
    method: 'POST',
    path: '/untag',
    description:
      '<p>Removes the given tags (metadata) from the resource.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UntagResource</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      resourceArn: type('string').describe('The ARN of the resource.'),
      tagKeys: type(TagKeySchema)
        .array()
        .describe('A list of the keys of the tags to be removed from the resource.'),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
