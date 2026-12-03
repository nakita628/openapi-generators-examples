import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateSnapshotFromVolumeRecoveryPointInputSchema,
  CreateSnapshotFromVolumeRecoveryPointOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630CreateSnapshotFromVolumeRecoveryPointRouter = t.router(
  {
    postXAmzTargetStorageGateway20130630CreateSnapshotFromVolumeRecoveryPoint: t.procedure
      .input(Schema.toStandardSchemaV1(CreateSnapshotFromVolumeRecoveryPointInputSchema))
      .output(Schema.toStandardSchemaV1(CreateSnapshotFromVolumeRecoveryPointOutputSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
