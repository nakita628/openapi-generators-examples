import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopPiiEntitiesDetectionJobRequestSchema,
  StopPiiEntitiesDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StopPiiEntitiesDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StopPiiEntitiesDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(StopPiiEntitiesDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StopPiiEntitiesDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
