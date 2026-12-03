import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionModifyVpcTenancyRouter = t.router({
  getActionModifyVpcTenancy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          VpcId: Schema.String,
          InstanceTenancy: Schema.Literal('default'),
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('ModifyVpcTenancy'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpcTenancy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyVpcTenancy'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
