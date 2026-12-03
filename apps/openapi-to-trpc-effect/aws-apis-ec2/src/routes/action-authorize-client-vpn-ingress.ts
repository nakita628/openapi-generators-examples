import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionAuthorizeClientVpnIngressRouter = t.router({
  getActionAuthorizeClientVpnIngress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientVpnEndpointId: Schema.String,
          TargetNetworkCidr: Schema.String,
          AccessGroupId: Schema.optionalKey(Schema.String),
          AuthorizeAllGroups: Schema.optionalKey(Schema.Boolean),
          Description: Schema.optionalKey(Schema.String),
          ClientToken: Schema.optionalKey(Schema.String),
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('AuthorizeClientVpnIngress'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAuthorizeClientVpnIngress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('AuthorizeClientVpnIngress'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
