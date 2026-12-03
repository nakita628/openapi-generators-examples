import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateVolumeRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218UpdateVolumeRouter = t.router({
  postXAmzTargetOpsWorks20130218UpdateVolume: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateVolumeRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
