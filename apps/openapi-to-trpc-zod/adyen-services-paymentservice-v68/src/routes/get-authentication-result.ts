import { initTRPC, TRPCError } from '@trpc/server'
import {
  AuthenticationResultRequestSchema,
  AuthenticationResultResponseSchema,
} from '../components'

const t = initTRPC.create()

export const getAuthenticationResultRouter = t.router({
  postGetAuthenticationResult: t.procedure
    .input(AuthenticationResultRequestSchema)
    .output(AuthenticationResultResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
