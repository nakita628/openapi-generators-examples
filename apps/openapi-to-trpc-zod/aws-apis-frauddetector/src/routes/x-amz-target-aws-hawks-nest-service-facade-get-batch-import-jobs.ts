import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetBatchImportJobsResultSchema, IdentifierSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetBatchImportJobsRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetBatchImportJobs: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        jobId: z
          .intersection(
            IdentifierSchema,
            z.any().meta({ description: 'The ID of the batch import job to get.' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetBatchImportJobsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
