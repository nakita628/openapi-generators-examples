import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagResourceResultSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const tagResourceRouter = t.router({
  postTagResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Arn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/,
            ),
          ).annotate({
            description: 'The Amazon Resource Name (ARN) of the notification rule to tag.',
          }),
          Tags: Schema.Record(Schema.String, TagValueSchema).annotate({
            description:
              'The list of tags to associate with the resource. Tag key names cannot start with "<code>aws</code>".',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagResourceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
