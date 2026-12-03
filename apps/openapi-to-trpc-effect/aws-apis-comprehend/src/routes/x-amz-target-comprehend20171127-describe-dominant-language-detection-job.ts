import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeDominantLanguageDetectionJobRequestSchema,
  DescribeDominantLanguageDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeDominantLanguageDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127DescribeDominantLanguageDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDominantLanguageDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDominantLanguageDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
