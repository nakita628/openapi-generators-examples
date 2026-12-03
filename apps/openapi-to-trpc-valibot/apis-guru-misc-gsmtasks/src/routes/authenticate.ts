import { initTRPC, TRPCError } from '@trpc/server'
import { AuthTokenSchema } from '../components'

const t = initTRPC.create()

export const authenticateRouter = t.router({
  postAuthenticate: t.procedure
    .input(AuthTokenSchema)
    .output(AuthTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
