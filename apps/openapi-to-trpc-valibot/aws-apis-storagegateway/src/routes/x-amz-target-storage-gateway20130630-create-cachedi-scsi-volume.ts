import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateCachediSCSIVolumeInputSchema,
  CreateCachediSCSIVolumeOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630CreateCachediSCSIVolumeRouter = t.router({
  postXAmzTargetStorageGateway20130630CreateCachediSCSIVolume: t.procedure
    .input(CreateCachediSCSIVolumeInputSchema)
    .output(CreateCachediSCSIVolumeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
