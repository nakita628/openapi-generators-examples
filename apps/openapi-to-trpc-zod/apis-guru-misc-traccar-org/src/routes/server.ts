import { initTRPC, TRPCError } from '@trpc/server'
import { ServerSchema } from '../components'

const t = initTRPC.create()

export const serverRouter = t.router({
  getServer: t.procedure.output(ServerSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putServer: t.procedure
    .input(ServerSchema)
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
