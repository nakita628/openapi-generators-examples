import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionModifyPrivateDnsNameOptionsRouter = t.router({
  getActionModifyPrivateDnsNameOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DryRun: Schema.optionalKey(Schema.Boolean),
          InstanceId: Schema.String,
          PrivateDnsHostnameType: Schema.optionalKey(Schema.Literals(['ip-name', 'resource-name'])),
          EnableResourceNameDnsARecord: Schema.optionalKey(Schema.Boolean),
          EnableResourceNameDnsAAAARecord: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('ModifyPrivateDnsNameOptions'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyPrivateDnsNameOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyPrivateDnsNameOptions'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
