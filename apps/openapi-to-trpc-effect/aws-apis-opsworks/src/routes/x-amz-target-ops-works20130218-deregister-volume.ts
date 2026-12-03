import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeregisterVolumeRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DeregisterVolumeRouter = t.router({
  postXAmzTargetOpsWorks20130218DeregisterVolume: t.procedure
    .input(Schema.toStandardSchemaV1(DeregisterVolumeRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
