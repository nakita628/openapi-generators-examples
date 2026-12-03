import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateStorediSCSIVolumeInputSchema,
  CreateStorediSCSIVolumeOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630CreateStorediSCSIVolumeRouter = t.router({
  postXAmzTargetStorageGateway20130630CreateStorediSCSIVolume: t.procedure
    .input(Schema.toStandardSchemaV1(CreateStorediSCSIVolumeInputSchema))
    .output(Schema.toStandardSchemaV1(CreateStorediSCSIVolumeOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
