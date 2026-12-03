import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResourceArnSchema, TagKeySchema } from '../components'

const t = initTRPC.create()

export const ActionRemoveTagsRouter = t.router({
  getActionRemoveTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceArns: Schema.Array(ResourceArnSchema),
          TagKeys: Schema.Array(TagKeySchema),
          Action: Schema.Literal('RemoveTags'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('RemoveTags'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
