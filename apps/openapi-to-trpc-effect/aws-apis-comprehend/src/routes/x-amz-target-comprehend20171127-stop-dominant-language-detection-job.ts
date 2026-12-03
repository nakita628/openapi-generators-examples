import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopDominantLanguageDetectionJobRequestSchema,
  StopDominantLanguageDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StopDominantLanguageDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127StopDominantLanguageDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(StopDominantLanguageDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StopDominantLanguageDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
