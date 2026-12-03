import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IntlVerificationSchema, IntlVerificationWritableSchema } from '../components'

const t = initTRPC.create()

export const intlVerificationsRouter = t.router({
  postIntlVerifications: t.procedure
    .input(Schema.toStandardSchemaV1(IntlVerificationWritableSchema))
    .output(Schema.toStandardSchemaV1(IntlVerificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
