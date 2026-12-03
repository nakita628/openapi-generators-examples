import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribePiiEntitiesDetectionJobRequestSchema,
  DescribePiiEntitiesDetectionJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribePiiEntitiesDetectionJobRouter = t.router({
  postXAmzTargetComprehend20171127DescribePiiEntitiesDetectionJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribePiiEntitiesDetectionJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribePiiEntitiesDetectionJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
