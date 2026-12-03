import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VerifySecurityCodeResponseSchema } from '../components'

const t = initTRPC.create()

export const verifySecurityCodeRouter = t.router({
  getVerifySecurityCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'security-code': Schema.String,
          'limit-by': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VerifySecurityCodeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
