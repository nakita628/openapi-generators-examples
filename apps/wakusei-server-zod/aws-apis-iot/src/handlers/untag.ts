import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      resourceArn: z.string().meta({ description: 'The ARN of the resource.' }),
      tagKeys: z
        .array(TagKeySchema)
        .meta({ description: 'A list of the keys of the tags to be removed from the resource.' }),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
