import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VerifyAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  postAccount1Pushuri: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccount2Verify: t.procedure
    .output(Schema.toStandardSchemaV1(VerifyAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
