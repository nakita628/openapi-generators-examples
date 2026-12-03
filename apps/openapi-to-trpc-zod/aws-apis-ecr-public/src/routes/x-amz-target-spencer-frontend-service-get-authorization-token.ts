import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetAuthorizationTokenRequestSchema,
  GetAuthorizationTokenResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceGetAuthorizationTokenRouter = t.router({
  postXAmzTargetSpencerFrontendServiceGetAuthorizationToken: t.procedure
    .input(GetAuthorizationTokenRequestSchema)
    .output(GetAuthorizationTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
