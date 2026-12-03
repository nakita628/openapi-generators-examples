import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagKeySchema, UntagResourceResponseSchema } from '../components'

export const postUntagresource = os
  .route({
    method: 'POST',
    path: '/untagresource',
    description:
      'Removes the specified tag key and value pairs from the specified resource share or managed permission.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceShareArn: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the resource share that you want to remove tags from. The tags are removed from the resource share, not the resources in the resource share. You must specify either <code>resourceShareArn</code>, or <code>resourceArn</code>, but not both.',
          ),
        ),
      ),
      tagKeys: v.pipe(
        v.array(TagKeySchema),
        v.description('Specifies a list of one or more tag keys that you want to remove.'),
      ),
      resourceArn: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the managed permission that you want to remove tags from. You must specify either <code>resourceArn</code>, or <code>resourceShareArn</code>, but not both.',
          ),
        ),
      ),
    }),
  )
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
