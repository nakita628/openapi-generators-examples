import { os } from '@orpc/server'
import * as z from 'zod'
import { TagResourceResponseSchema, TagSchema } from '../components'

export const postTagresource = os
  .route({
    method: 'POST',
    path: '/tagresource',
    description:
      '<p>Adds the specified tag keys and values to a resource share or managed permission. If you choose a resource share, the tags are attached to only the resource share, not to the resources that are in the resource share.</p> <p>The tags on a managed permission are the same for all versions of the managed permission.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceShareArn: z
        .string()
        .meta({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to add tags to. You must specify <i>either</i> <code>resourceShareArn</code>, or <code>resourceArn</code>, but not both.',
        })
        .exactOptional(),
      tags: z
        .array(TagSchema)
        .meta({
          description:
            'A list of one or more tag key and value pairs. The tag key must be present and not be an empty string. The tag value must be present but can be an empty string.',
        }),
      resourceArn: z
        .string()
        .meta({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to add tags to. You must specify <i>either</i> <code>resourceArn</code>, or <code>resourceShareArn</code>, but not both.',
        })
        .exactOptional(),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
