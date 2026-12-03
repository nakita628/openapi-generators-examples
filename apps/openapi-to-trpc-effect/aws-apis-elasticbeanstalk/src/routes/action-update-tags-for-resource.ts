import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagKeySchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionUpdateTagsForResourceRouter = t.router({
  getActionUpdateTagsForResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceArn: Schema.String,
          TagsToAdd: Schema.optionalKey(Schema.Array(TagSchema)),
          TagsToRemove: Schema.optionalKey(Schema.Array(TagKeySchema)),
          Action: Schema.Literal('UpdateTagsForResource'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateTagsForResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('UpdateTagsForResource'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
