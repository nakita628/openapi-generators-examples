import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartConfigurationRecorderRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceStartConfigurationRecorderRouter = t.router({
  postXAmzTargetStarlingDoveServiceStartConfigurationRecorder: t.procedure
    .input(Schema.toStandardSchemaV1(StartConfigurationRecorderRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
