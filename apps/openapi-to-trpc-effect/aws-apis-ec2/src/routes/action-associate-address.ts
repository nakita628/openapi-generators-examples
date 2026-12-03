import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionAssociateAddressRouter = t.router({
  getActionAssociateAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AllocationId: Schema.optionalKey(Schema.String),
          InstanceId: Schema.optionalKey(Schema.String),
          PublicIp: Schema.optionalKey(Schema.String),
          AllowReassociation: Schema.optionalKey(Schema.Boolean),
          DryRun: Schema.optionalKey(Schema.Boolean),
          NetworkInterfaceId: Schema.optionalKey(Schema.String),
          PrivateIpAddress: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('AssociateAddress'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateAddress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('AssociateAddress'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
