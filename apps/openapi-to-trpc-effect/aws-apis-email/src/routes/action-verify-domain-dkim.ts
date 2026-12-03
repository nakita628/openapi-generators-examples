import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionVerifyDomainDkimRouter = t.router({
  getActionVerifyDomainDkim: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Domain: Schema.String,
          Action: Schema.Literal('VerifyDomainDkim'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionVerifyDomainDkim: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('VerifyDomainDkim'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
