import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const tagsOperationTagResourceRouter = t.router({
  postTagsOperationTagResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          operation: Schema.Literal('tag-resource'),
          ResourceARN: Schema.String.check(
            Schema.isPattern(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'The resource ARN.' }),
          Tags: Schema.Array(TagSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({ description: 'The tag key-value pairs.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
