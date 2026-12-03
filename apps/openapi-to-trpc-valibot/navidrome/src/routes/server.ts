import { initTRPC, TRPCError } from '@trpc/server'
import { ServerInfoSchema } from '../components'

const t = initTRPC.create()

export const serverRouter = t.router({
  getServer: t.procedure.output(ServerInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
