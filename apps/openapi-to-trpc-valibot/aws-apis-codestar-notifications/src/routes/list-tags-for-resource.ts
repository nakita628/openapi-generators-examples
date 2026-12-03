import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTagsForResourceResultSchema } from '../components'

const t = initTRPC.create()

export const listTagsForResourceRouter = t.router({
  postListTagsForResource: t.procedure
    .input(
      v.object({
        Arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/,
            ),
          ),
          v.description('The Amazon Resource Name (ARN) for the notification rule.'),
        ),
      }),
    )
    .output(ListTagsForResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
