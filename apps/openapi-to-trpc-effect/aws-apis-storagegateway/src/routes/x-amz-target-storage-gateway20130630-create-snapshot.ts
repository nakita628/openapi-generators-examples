import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateSnapshotInputSchema, CreateSnapshotOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630CreateSnapshotRouter = t.router({
  postXAmzTargetStorageGateway20130630CreateSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(CreateSnapshotInputSchema))
    .output(Schema.toStandardSchemaV1(CreateSnapshotOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
