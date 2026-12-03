import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagKeySchema } from '../components'

const t = initTRPC.create()

export const tagsOperationUntagResourceRouter = t.router({
  postTagsOperationUntagResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          operation: Schema.Literal('untag-resource'),
          ResourceARN: Schema.String.check(
            Schema.isPattern(/^arn[\/\:\-\_\.a-zA-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'The resource ARN.' }),
          TagKeys: Schema.Array(TagKeySchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({ description: 'The tag keys.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
