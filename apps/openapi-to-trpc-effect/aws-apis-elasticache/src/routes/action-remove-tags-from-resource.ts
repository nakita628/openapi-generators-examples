import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionRemoveTagsFromResourceRouter = t.router({
  getActionRemoveTagsFromResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceName: Schema.String,
          TagKeys: Schema.Array(StringSchema),
          Action: Schema.Literal('RemoveTagsFromResource'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveTagsFromResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('RemoveTagsFromResource'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
