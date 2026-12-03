import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionAuthorizeDBSecurityGroupIngressRouter = t.router({
  getActionAuthorizeDBSecurityGroupIngress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBSecurityGroupName: Schema.String,
          CIDRIP: Schema.optionalKey(Schema.String),
          EC2SecurityGroupName: Schema.optionalKey(Schema.String),
          EC2SecurityGroupId: Schema.optionalKey(Schema.String),
          EC2SecurityGroupOwnerId: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('AuthorizeDBSecurityGroupIngress'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAuthorizeDBSecurityGroupIngress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('AuthorizeDBSecurityGroupIngress'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
