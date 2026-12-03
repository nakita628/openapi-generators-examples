import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VmSnapshotConfigSchema } from '../components'

const t = initTRPC.create()

export const vmSnapshotRouter = t.router({
  putVmSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(VmSnapshotConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
