import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionModifyInstancePlacementRouter = t.router({
  getActionModifyInstancePlacement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Affinity: Schema.optionalKey(Schema.Literals(['default', 'host'])),
          GroupName: Schema.optionalKey(Schema.String),
          HostId: Schema.optionalKey(Schema.String),
          InstanceId: Schema.String,
          Tenancy: Schema.optionalKey(Schema.Literals(['dedicated', 'host'])),
          PartitionNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          HostResourceGroupArn: Schema.optionalKey(Schema.String),
          GroupId: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('ModifyInstancePlacement'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyInstancePlacement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyInstancePlacement'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
