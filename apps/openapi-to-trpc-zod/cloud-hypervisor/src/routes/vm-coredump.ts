import { initTRPC, TRPCError } from '@trpc/server'
import { VmCoredumpDataSchema } from '../components'

const t = initTRPC.create()

export const vmCoredumpRouter = t.router({
  putVmCoredump: t.procedure.input(VmCoredumpDataSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
