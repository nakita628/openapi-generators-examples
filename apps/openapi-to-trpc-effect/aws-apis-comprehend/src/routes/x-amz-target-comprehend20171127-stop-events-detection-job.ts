import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopEventsDetectionJobRequestSchema,
  StopEventsDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StopEventsDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StopEventsDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(StopEventsDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StopEventsDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
