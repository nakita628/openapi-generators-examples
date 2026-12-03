import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteConfigurationRecorderRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteConfigurationRecorderRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteConfigurationRecorder: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteConfigurationRecorderRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
