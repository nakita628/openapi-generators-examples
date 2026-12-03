import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BlockStorageSnapshotSchema, LabelsSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const blockStorageSnapshotRouter = t.router({
  getBlockStorageSnapshotId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(BlockStorageSnapshotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBlockStorageSnapshotId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().max(255).nullable().meta({ description: 'Snapshot name' }).exactOptional(),
        labels: LabelsSchema.nullable().meta({ description: 'Resource labels' }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBlockStorageSnapshotId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlockStorageSnapshot: t.procedure
    .output(
      z.object({ 'block-storage-snapshots': z.array(BlockStorageSnapshotSchema).exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
