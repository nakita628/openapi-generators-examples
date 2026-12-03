import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTagsResponseSchema, TagKeySchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const _20170331Router = t.router({
  get20170331TagsARN: t.procedure
    .input(
      z.object({
        ARN: z
          .string()
          .regex(
            /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
      }),
    )
    .output(ListTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20170331TagsARN: t.procedure
    .input(
      z.object({
        ARN: z
          .string()
          .regex(
            /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'A list of tags to apply to the function.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20170331TagsARNTagKeys: t.procedure
    .input(
      z.object({
        ARN: z
          .string()
          .regex(
            /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
          ),
        tagKeys: z.array(TagKeySchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
