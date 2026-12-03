import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutConfigurationRecorderRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutConfigurationRecorderRouter = t.router({
  postXAmzTargetStarlingDoveServicePutConfigurationRecorder: t.procedure
    .input(Schema.toStandardSchemaV1(PutConfigurationRecorderRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
