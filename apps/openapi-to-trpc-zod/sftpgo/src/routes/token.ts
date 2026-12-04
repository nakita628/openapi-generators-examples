import { initTRPC, TRPCError } from '@trpc/server'
import { TokenSchema } from '../components'

const t = initTRPC.create()

export const tokenRouter = t.router({
  getToken: t.procedure.output(TokenSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
