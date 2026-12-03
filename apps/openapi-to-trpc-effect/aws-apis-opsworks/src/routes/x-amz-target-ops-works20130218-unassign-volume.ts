import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UnassignVolumeRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218UnassignVolumeRouter = t.router({
  postXAmzTargetOpsWorks20130218UnassignVolume: t.procedure
    .input(Schema.toStandardSchemaV1(UnassignVolumeRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
