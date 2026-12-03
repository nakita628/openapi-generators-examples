import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionModifyIpamResourceCidrRouter = t.router({
  getActionModifyIpamResourceCidr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DryRun: Schema.optionalKey(Schema.Boolean),
          ResourceId: Schema.String,
          ResourceCidr: Schema.String,
          ResourceRegion: Schema.String,
          CurrentIpamScopeId: Schema.String,
          DestinationIpamScopeId: Schema.optionalKey(Schema.String),
          Monitored: Schema.Boolean,
          Action: Schema.Literal('ModifyIpamResourceCidr'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyIpamResourceCidr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyIpamResourceCidr'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
