import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TargetDescriptionSchema } from '../components'

const t = initTRPC.create()

export const ActionDeregisterTargetsRouter = t.router({
  getActionDeregisterTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TargetGroupArn: Schema.String,
          Targets: Schema.Array(TargetDescriptionSchema),
          Action: Schema.Literal('DeregisterTargets'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeregisterTargets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeregisterTargets'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
