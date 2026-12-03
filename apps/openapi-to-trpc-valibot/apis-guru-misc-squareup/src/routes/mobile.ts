import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateMobileAuthorizationCodeRequestSchema,
  CreateMobileAuthorizationCodeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const mobileRouter = t.router({
  postMobileAuthorizationCode: t.procedure
    .input(CreateMobileAuthorizationCodeRequestSchema)
    .output(CreateMobileAuthorizationCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
