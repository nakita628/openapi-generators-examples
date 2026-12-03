import { initTRPC, TRPCError } from '@trpc/server'
import {
  AuthGetRequestSchema,
  AuthGetResponseSchema,
  AuthVerifyRequestSchema,
  AuthVerifyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthGet: t.procedure
    .input(AuthGetRequestSchema)
    .output(AuthGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthVerify: t.procedure
    .input(AuthVerifyRequestSchema)
    .output(AuthVerifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
