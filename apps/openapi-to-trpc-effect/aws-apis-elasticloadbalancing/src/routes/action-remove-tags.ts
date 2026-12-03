import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccessPointNameSchema, TagKeyOnlySchema } from '../components'

const t = initTRPC.create()

export const ActionRemoveTagsRouter = t.router({
  getActionRemoveTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoadBalancerNames: Schema.Array(AccessPointNameSchema),
          Tags: Schema.Array(TagKeyOnlySchema).check(Schema.isMinLength(1)),
          Action: Schema.Literal('RemoveTags'),
          Version: Schema.Literal('2012-06-01'),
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
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
