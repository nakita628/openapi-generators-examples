import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTagsResponseSchema, TagKeySchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const _20170331Router = t.router({
  get20170331TagsARN: t.procedure
    .input(
      v.object({
        ARN: v.pipe(
          v.string(),
          v.regex(
            /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
        ),
      }),
    )
    .output(ListTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20170331TagsARN: t.procedure
    .input(
      v.object({
        ARN: v.pipe(
          v.string(),
          v.regex(
            /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
        ),
        Tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('A list of tags to apply to the function.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20170331TagsARNTagKeys: t.procedure
    .input(
      v.object({
        ARN: v.pipe(
          v.string(),
          v.regex(
            /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
        ),
        tagKeys: v.array(TagKeySchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
