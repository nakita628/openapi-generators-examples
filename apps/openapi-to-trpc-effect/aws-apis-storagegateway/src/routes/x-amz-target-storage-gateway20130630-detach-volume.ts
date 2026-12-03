import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DetachVolumeInputSchema, DetachVolumeOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DetachVolumeRouter = t.router({
  postXAmzTargetStorageGateway20130630DetachVolume: t.procedure
    .input(Schema.toStandardSchemaV1(DetachVolumeInputSchema))
    .output(Schema.toStandardSchemaV1(DetachVolumeOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
