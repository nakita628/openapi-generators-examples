import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartPiiEntitiesDetectionJobRequestSchema,
  StartPiiEntitiesDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StartPiiEntitiesDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StartPiiEntitiesDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(StartPiiEntitiesDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StartPiiEntitiesDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
