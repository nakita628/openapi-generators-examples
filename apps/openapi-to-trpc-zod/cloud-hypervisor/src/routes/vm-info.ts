import { initTRPC, TRPCError } from '@trpc/server'
import { VmInfoSchema } from '../components'

const t = initTRPC.create()

export const vmInfoRouter = t.router({
  getVmInfo: t.procedure.output(VmInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
