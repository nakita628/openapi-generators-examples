import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SMSVerifyResponseSchema } from '../components'

const t = initTRPC.create()

export const smsVerifyRouter = t.router({
  postSmsVerify: t.procedure
    .output(Schema.toStandardSchemaV1(SMSVerifyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
