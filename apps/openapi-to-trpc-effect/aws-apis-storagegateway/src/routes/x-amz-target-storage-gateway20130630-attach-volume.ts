import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AttachVolumeInputSchema, AttachVolumeOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630AttachVolumeRouter = t.router({
  postXAmzTargetStorageGateway20130630AttachVolume: t.procedure
    .input(Schema.toStandardSchemaV1(AttachVolumeInputSchema))
    .output(Schema.toStandardSchemaV1(AttachVolumeOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
