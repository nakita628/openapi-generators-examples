import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopEntitiesDetectionV2JobRequestSchema,
  StopEntitiesDetectionV2JobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030StopEntitiesDetectionV2JobRouter = t.router({
  postXAmzTargetComprehendMedical20181030StopEntitiesDetectionV2Job: t.procedure
    .input(Schema.toStandardSchemaV1(StopEntitiesDetectionV2JobRequestSchema))
    .output(Schema.toStandardSchemaV1(StopEntitiesDetectionV2JobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
