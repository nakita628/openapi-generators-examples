import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopKeyPhrasesDetectionJobRequestSchema,
  StopKeyPhrasesDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StopKeyPhrasesDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StopKeyPhrasesDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(StopKeyPhrasesDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StopKeyPhrasesDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
