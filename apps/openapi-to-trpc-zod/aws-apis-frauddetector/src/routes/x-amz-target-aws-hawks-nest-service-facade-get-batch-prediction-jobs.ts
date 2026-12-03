import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetBatchPredictionJobsResultSchema, IdentifierSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetBatchPredictionJobsRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetBatchPredictionJobs: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        jobId: z
          .intersection(
            IdentifierSchema,
            z.any().meta({ description: 'The batch prediction job for which to get the details.' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetBatchPredictionJobsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
