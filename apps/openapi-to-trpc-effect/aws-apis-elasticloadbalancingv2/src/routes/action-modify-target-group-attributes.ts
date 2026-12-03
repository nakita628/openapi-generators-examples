import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TargetGroupAttributeSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyTargetGroupAttributesRouter = t.router({
  getActionModifyTargetGroupAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TargetGroupArn: Schema.String,
          Attributes: Schema.Array(TargetGroupAttributeSchema),
          Action: Schema.Literal('ModifyTargetGroupAttributes'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyTargetGroupAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyTargetGroupAttributes'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
