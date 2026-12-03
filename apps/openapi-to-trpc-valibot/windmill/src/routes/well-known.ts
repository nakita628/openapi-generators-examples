import { initTRPC, TRPCError } from '@trpc/server'
import { JwksResponseSchema } from '../components'

const t = initTRPC.create()

export const wellKnownRouter = t.router({
  getWellKnownJwksJson: t.procedure.output(JwksResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
