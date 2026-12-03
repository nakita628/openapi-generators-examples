import { initTRPC, TRPCError } from '@trpc/server'
import { AuthenticationTokenSchema, StsAuthRequestSchema } from '../components'

const t = initTRPC.create()

export const stsRouter = t.router({
  postStsLogin: t.procedure
    .input(StsAuthRequestSchema)
    .output(AuthenticationTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
