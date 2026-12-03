import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArnSchema, ListDatasetExportJobsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListDatasetExportJobsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListDatasetExportJobs: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        datasetArn: z
          .intersection(
            ArnSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) of the dataset to list the dataset export jobs for.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDatasetExportJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
