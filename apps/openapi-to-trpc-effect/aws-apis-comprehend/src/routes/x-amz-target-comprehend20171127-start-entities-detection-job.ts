import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartEntitiesDetectionJobRequestSchema,
  StartEntitiesDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StartEntitiesDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StartEntitiesDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(StartEntitiesDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StartEntitiesDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
