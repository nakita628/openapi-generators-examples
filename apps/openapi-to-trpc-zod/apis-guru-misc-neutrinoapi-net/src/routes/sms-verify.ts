import { initTRPC, TRPCError } from '@trpc/server'
import { SMSVerifyResponseSchema } from '../components'

const t = initTRPC.create()

export const smsVerifyRouter = t.router({
  postSmsVerify: t.procedure.output(SMSVerifyResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
