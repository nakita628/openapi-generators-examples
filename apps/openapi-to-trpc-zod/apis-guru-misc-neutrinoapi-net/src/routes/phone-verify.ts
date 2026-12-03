import { initTRPC, TRPCError } from '@trpc/server'
import { PhoneVerifyResponseSchema } from '../components'

const t = initTRPC.create()

export const phoneVerifyRouter = t.router({
  postPhoneVerify: t.procedure.output(PhoneVerifyResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
