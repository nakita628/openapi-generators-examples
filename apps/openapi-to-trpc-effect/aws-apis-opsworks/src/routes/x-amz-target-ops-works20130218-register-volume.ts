import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterVolumeRequestSchema, RegisterVolumeResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218RegisterVolumeRouter = t.router({
  postXAmzTargetOpsWorks20130218RegisterVolume: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterVolumeRequestSchema))
    .output(Schema.toStandardSchemaV1(RegisterVolumeResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
