import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PhoneVerifyResponseSchema } from '../components'

const t = initTRPC.create()

export const phoneVerifyRouter = t.router({
  postPhoneVerify: t.procedure
    .output(Schema.toStandardSchemaV1(PhoneVerifyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
