import { initTRPC, TRPCError } from '@trpc/server'
import {
  UserAuthLoginOptionsRequestBodySchema,
  UserAuthLoginOptionsResponseSchema,
  UserAuthRequestBodySchema,
  UserAuthResponseSchema,
} from '../components'

const t = initTRPC.create()

export const userauthRouter = t.router({
  postUserauth: t.procedure
    .input(UserAuthRequestBodySchema)
    .output(UserAuthResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserauthLoginOptions: t.procedure
    .input(UserAuthLoginOptionsRequestBodySchema)
    .output(UserAuthLoginOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
