import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DemoAuthResponseSchema, DemoAuthVerifyResponseSchema } from '../components'

const t = initTRPC.create()

export const signupRouter = t.router({
  postSignup1Demoauthverify: t.procedure
    .output(Schema.toStandardSchemaV1(DemoAuthVerifyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSignup2Demoauth: t.procedure
    .output(Schema.toStandardSchemaV1(DemoAuthResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
