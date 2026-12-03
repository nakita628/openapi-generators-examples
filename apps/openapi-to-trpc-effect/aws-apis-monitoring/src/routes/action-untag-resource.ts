import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagKeySchema } from '../components'

const t = initTRPC.create()

export const ActionUntagResourceRouter = t.router({
  getActionUntagResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceARN: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ),
          TagKeys: Schema.Array(TagKeySchema),
          Action: Schema.Literal('UntagResource'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUntagResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('UntagResource'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
