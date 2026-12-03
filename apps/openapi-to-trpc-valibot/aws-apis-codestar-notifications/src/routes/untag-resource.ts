import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagKeySchema, UntagResourceResultSchema } from '../components'

const t = initTRPC.create()

export const untagResourceRouter = t.router({
  postUntagResourceResourceArnTagKeys: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/,
          ),
        ),
        tagKeys: v.array(TagKeySchema),
      }),
    )
    .output(UntagResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
