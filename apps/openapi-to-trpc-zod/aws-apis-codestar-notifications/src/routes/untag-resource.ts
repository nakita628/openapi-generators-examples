import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagKeySchema, UntagResourceResultSchema } from '../components'

const t = initTRPC.create()

export const untagResourceRouter = t.router({
  postUntagResourceResourceArnTagKeys: t.procedure
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(
            /^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/,
          ),
        tagKeys: z.array(TagKeySchema),
      }),
    )
    .output(UntagResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
