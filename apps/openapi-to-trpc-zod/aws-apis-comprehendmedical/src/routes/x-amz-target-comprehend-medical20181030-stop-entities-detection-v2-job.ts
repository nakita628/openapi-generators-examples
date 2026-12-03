import { initTRPC, TRPCError } from '@trpc/server'
import {
  StopEntitiesDetectionV2JobRequestSchema,
  StopEntitiesDetectionV2JobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030StopEntitiesDetectionV2JobRouter = t.router({
  postXAmzTargetComprehendMedical20181030StopEntitiesDetectionV2Job: t.procedure
    .input(StopEntitiesDetectionV2JobRequestSchema)
    .output(StopEntitiesDetectionV2JobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
