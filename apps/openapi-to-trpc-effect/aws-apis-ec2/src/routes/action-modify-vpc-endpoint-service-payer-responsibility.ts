import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionModifyVpcEndpointServicePayerResponsibilityRouter = t.router({
  getActionModifyVpcEndpointServicePayerResponsibility: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DryRun: Schema.optionalKey(Schema.Boolean),
          ServiceId: Schema.String,
          PayerResponsibility: Schema.Literal('ServiceOwner'),
          Action: Schema.Literal('ModifyVpcEndpointServicePayerResponsibility'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpcEndpointServicePayerResponsibility: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyVpcEndpointServicePayerResponsibility'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
