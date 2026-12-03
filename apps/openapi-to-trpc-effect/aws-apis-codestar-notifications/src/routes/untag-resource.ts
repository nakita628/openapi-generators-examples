import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagKeySchema, UntagResourceResultSchema } from '../components'

const t = initTRPC.create()

export const untagResourceRouter = t.router({
  postUntagResourceResourceArnTagKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/,
            ),
          ),
          tagKeys: Schema.Array(TagKeySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UntagResourceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
