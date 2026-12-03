import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTagsResponseSchema, TagKeySchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const _20170331Router = t.router({
  get20170331TagsARN: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ARN: Schema.String.check(
            Schema.isPattern(
              /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTagsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20170331TagsARN: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ARN: Schema.String.check(
            Schema.isPattern(
              /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
            ),
          ),
          Tags: Schema.Record(Schema.String, TagValueSchema).annotate({
            description: 'A list of tags to apply to the function.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20170331TagsARNTagKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ARN: Schema.String.check(
            Schema.isPattern(
              /arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}(-gov)?-[a-z]+-\d{1}:\d{12}:function:[a-zA-Z0-9-_]+(:(\$LATEST|[a-zA-Z0-9-_]+))?/,
            ),
          ),
          tagKeys: Schema.Array(TagKeySchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
