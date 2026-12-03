import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagResourceResponseSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const tagresourceRouter = t.router({
  postTagresource: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
