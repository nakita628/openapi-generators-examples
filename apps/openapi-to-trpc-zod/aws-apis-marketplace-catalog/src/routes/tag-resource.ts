import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagResourceResponseSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const TagResourceRouter = t.router({
  postTagResource: t.procedure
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
              'Required. The Amazon Resource Name (ARN) associated with the resource you want to tag.',
          }),
        Tags: z
          .array(TagSchema)
          .min(1)
          .max(200)
          .meta({
            description:
              'Required. A list of objects specifying each key name and value. Number of objects allowed: 1-50.',
          }),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
