import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartKeyPhrasesDetectionJobRequestSchema,
  StartKeyPhrasesDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StartKeyPhrasesDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StartKeyPhrasesDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(StartKeyPhrasesDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StartKeyPhrasesDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
