import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateCachediSCSIVolumeInputSchema,
  CreateCachediSCSIVolumeOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630CreateCachediSCSIVolumeRouter = t.router({
  postXAmzTargetStorageGateway20130630CreateCachediSCSIVolume: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCachediSCSIVolumeInputSchema))
    .output(Schema.toStandardSchemaV1(CreateCachediSCSIVolumeOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
