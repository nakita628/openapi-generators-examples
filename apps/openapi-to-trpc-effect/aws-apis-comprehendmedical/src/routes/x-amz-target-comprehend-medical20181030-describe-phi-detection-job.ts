import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribePHIDetectionJobRequestSchema,
  DescribePHIDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030DescribePHIDetectionJobRouter = t.router({
  postXAmzTargetComprehendMedical20181030DescribePHIDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribePHIDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribePHIDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
