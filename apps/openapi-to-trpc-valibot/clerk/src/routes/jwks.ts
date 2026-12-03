import { initTRPC, TRPCError } from '@trpc/server'
import { JWKSSchema } from '../components'

const t = initTRPC.create()

export const jwksRouter = t.router({
  getJwks: t.procedure.output(JWKSSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
