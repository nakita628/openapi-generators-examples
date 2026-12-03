import { initTRPC, TRPCError } from '@trpc/server'
import { NetworkSchema } from '../components'

const t = initTRPC.create()

export const networkRouter = t.router({
  getNetwork: t.procedure.output(NetworkSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchNetwork: t.procedure
    .input(NetworkSchema)
    .output(NetworkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
