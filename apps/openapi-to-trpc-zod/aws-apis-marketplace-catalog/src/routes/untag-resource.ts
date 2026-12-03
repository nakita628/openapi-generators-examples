import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagKeySchema, UntagResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const UntagResourceRouter = t.router({
  postUntagResource: t.procedure
    .input(
      z.object({
        ResourceArn: z
          .string()
          .regex(
            /^arn:[\w+=\/,.@-]+:aws-marketplace:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=,.@-]+)*$/,
          )
          .min(1)
          .max(255)
          .meta({
            description:
              'Required. The Amazon Resource Name (ARN) associated with the resource you want to remove the tag from.',
          }),
        TagKeys: z
          .array(TagKeySchema)
          .min(1)
          .max(200)
          .meta({
            description:
              'Required. A list of key names of tags to be removed. Number of strings allowed: 0-256.',
          }),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
