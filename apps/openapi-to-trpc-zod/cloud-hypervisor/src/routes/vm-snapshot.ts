import { initTRPC, TRPCError } from '@trpc/server'
import { VmSnapshotConfigSchema } from '../components'

const t = initTRPC.create()

export const vmSnapshotRouter = t.router({
  putVmSnapshot: t.procedure.input(VmSnapshotConfigSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
