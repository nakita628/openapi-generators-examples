import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteVolumeInputSchema, DeleteVolumeOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DeleteVolumeRouter = t.router({
  postXAmzTargetStorageGateway20130630DeleteVolume: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteVolumeInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteVolumeOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
