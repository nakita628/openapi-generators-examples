import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionPutDataProtectionPolicyRouter = t.router({
  getActionPutDataProtectionPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceArn: Schema.String,
          DataProtectionPolicy: Schema.String,
          Action: Schema.Literal('PutDataProtectionPolicy'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutDataProtectionPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('PutDataProtectionPolicy'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
