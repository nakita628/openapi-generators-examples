import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteTrafficMirrorFilterRuleRouter = t.router({
  getActionDeleteTrafficMirrorFilterRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TrafficMirrorFilterRuleId: Schema.String,
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('DeleteTrafficMirrorFilterRule'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTrafficMirrorFilterRule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteTrafficMirrorFilterRule'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
