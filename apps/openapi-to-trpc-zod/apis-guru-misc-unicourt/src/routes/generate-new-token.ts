import { initTRPC, TRPCError } from '@trpc/server'
import { AccessTokenRequestSchema, AccessTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const generateNewTokenRouter = t.router({
  postGenerateNewToken: t.procedure
    .input(AccessTokenRequestSchema)
    .output(AccessTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
