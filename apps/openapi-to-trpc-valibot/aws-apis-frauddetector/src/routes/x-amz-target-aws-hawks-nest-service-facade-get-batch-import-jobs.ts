import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetBatchImportJobsResultSchema, IdentifierSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetBatchImportJobsRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetBatchImportJobs: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          jobId: v.intersect([
            IdentifierSchema,
            v.pipe(v.any(), v.description('The ID of the batch import job to get.')),
          ]),
        }),
      ),
    )
    .output(GetBatchImportJobsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
