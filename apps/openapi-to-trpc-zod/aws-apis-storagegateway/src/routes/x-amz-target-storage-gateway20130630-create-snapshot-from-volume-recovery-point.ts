import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateSnapshotFromVolumeRecoveryPointInputSchema,
  CreateSnapshotFromVolumeRecoveryPointOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630CreateSnapshotFromVolumeRecoveryPointRouter = t.router(
  {
    postXAmzTargetStorageGateway20130630CreateSnapshotFromVolumeRecoveryPoint: t.procedure
      .input(CreateSnapshotFromVolumeRecoveryPointInputSchema)
      .output(CreateSnapshotFromVolumeRecoveryPointOutputSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
