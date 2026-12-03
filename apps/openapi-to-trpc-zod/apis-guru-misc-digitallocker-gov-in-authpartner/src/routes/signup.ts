import { initTRPC, TRPCError } from '@trpc/server'
import { DemoAuthResponseSchema, DemoAuthVerifyResponseSchema } from '../components'

const t = initTRPC.create()

export const signupRouter = t.router({
  postSignup1Demoauthverify: t.procedure.output(DemoAuthVerifyResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSignup2Demoauth: t.procedure.output(DemoAuthResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
