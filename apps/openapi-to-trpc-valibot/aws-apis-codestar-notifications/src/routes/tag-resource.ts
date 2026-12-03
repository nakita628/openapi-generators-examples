import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagResourceResultSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const tagResourceRouter = t.router({
  postTagResource: t.procedure
    .input(
      v.object({
        Arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/,
            ),
          ),
          v.description('The Amazon Resource Name (ARN) of the notification rule to tag.'),
        ),
        Tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'The list of tags to associate with the resource. Tag key names cannot start with "<code>aws</code>".',
          ),
        ),
      }),
    )
    .output(TagResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
