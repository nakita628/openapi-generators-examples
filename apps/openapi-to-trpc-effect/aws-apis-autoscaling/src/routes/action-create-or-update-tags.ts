import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateOrUpdateTagsRouter = t.router({
  getActionCreateOrUpdateTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Tags: Schema.Array(TagSchema),
          Action: Schema.Literal('CreateOrUpdateTags'),
          Version: Schema.Literal('2011-01-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateOrUpdateTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateOrUpdateTags'),
          Version: Schema.Literal('2011-01-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
