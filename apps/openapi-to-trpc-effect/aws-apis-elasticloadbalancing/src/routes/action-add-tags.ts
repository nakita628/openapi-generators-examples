import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccessPointNameSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionAddTagsRouter = t.router({
  getActionAddTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LoadBalancerNames: Schema.Array(AccessPointNameSchema),
          Tags: Schema.Array(TagSchema).check(Schema.isMinLength(1)),
          Action: Schema.Literal('AddTags'),
          Version: Schema.Literal('2012-06-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Action: Schema.Literal('AddTags'), Version: Schema.Literal('2012-06-01') }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
