import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionAuthorizeCacheSecurityGroupIngressRouter = t.router({
  getActionAuthorizeCacheSecurityGroupIngress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CacheSecurityGroupName: Schema.String,
          EC2SecurityGroupName: Schema.String,
          EC2SecurityGroupOwnerId: Schema.String,
          Action: Schema.Literal('AuthorizeCacheSecurityGroupIngress'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAuthorizeCacheSecurityGroupIngress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('AuthorizeCacheSecurityGroupIngress'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
