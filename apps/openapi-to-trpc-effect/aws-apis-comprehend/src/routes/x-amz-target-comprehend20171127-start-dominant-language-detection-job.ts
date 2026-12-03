import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartDominantLanguageDetectionJobRequestSchema,
  StartDominantLanguageDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StartDominantLanguageDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StartDominantLanguageDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(StartDominantLanguageDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StartDominantLanguageDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
