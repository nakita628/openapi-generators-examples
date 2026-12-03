import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopEntitiesDetectionJobRequestSchema,
  StopEntitiesDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StopEntitiesDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StopEntitiesDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(StopEntitiesDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StopEntitiesDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
