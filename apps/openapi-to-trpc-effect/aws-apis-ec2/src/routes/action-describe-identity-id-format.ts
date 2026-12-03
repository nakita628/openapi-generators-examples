import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDescribeIdentityIdFormatRouter = t.router({
  getActionDescribeIdentityIdFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PrincipalArn: Schema.String,
          Resource: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('DescribeIdentityIdFormat'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeIdentityIdFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeIdentityIdFormat'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
