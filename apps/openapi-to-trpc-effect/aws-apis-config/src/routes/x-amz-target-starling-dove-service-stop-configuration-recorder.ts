import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopConfigurationRecorderRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceStopConfigurationRecorderRouter = t.router({
  postXAmzTargetStarlingDoveServiceStopConfigurationRecorder: t.procedure
    .input(Schema.toStandardSchemaV1(StopConfigurationRecorderRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
