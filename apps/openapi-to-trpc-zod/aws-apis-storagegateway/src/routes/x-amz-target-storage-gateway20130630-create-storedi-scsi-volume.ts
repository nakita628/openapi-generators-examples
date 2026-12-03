import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateStorediSCSIVolumeInputSchema,
  CreateStorediSCSIVolumeOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630CreateStorediSCSIVolumeRouter = t.router({
  postXAmzTargetStorageGateway20130630CreateStorediSCSIVolume: t.procedure
    .input(CreateStorediSCSIVolumeInputSchema)
    .output(CreateStorediSCSIVolumeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
