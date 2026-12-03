import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartTopicsDetectionJobRequestSchema,
  StartTopicsDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StartTopicsDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StartTopicsDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(StartTopicsDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StartTopicsDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
