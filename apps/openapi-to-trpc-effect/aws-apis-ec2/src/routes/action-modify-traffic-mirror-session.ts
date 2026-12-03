import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TrafficMirrorSessionFieldSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyTrafficMirrorSessionRouter = t.router({
  getActionModifyTrafficMirrorSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TrafficMirrorSessionId: Schema.String,
          TrafficMirrorTargetId: Schema.optionalKey(Schema.String),
          TrafficMirrorFilterId: Schema.optionalKey(Schema.String),
          PacketLength: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          SessionNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          VirtualNetworkId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Description: Schema.optionalKey(Schema.String),
          RemoveField: Schema.optionalKey(Schema.Array(TrafficMirrorSessionFieldSchema)),
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('ModifyTrafficMirrorSession'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyTrafficMirrorSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyTrafficMirrorSession'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
