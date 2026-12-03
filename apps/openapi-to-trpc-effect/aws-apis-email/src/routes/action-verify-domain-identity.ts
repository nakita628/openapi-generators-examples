import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionVerifyDomainIdentityRouter = t.router({
  getActionVerifyDomainIdentity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Domain: Schema.String,
          Action: Schema.Literal('VerifyDomainIdentity'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionVerifyDomainIdentity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('VerifyDomainIdentity'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
