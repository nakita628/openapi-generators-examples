import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartEventsDetectionJobRequestSchema,
  StartEventsDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StartEventsDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StartEventsDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(StartEventsDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StartEventsDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
