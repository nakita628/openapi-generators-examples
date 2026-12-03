import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResourceArnSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionAddTagsRouter = t.router({
  getActionAddTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceArns: Schema.Array(ResourceArnSchema),
          Tags: Schema.Array(TagSchema).check(Schema.isMinLength(1)),
          Action: Schema.Literal('AddTags'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Action: Schema.Literal('AddTags'), Version: Schema.Literal('2015-12-01') }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
