import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTagsForResourceResultSchema } from '../components'

const t = initTRPC.create()

export const listTagsForResourceRouter = t.router({
  postListTagsForResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Arn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/,
            ),
          ).annotate({ description: 'The Amazon Resource Name (ARN) for the notification rule.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTagsForResourceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
