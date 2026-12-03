import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DocumentClassificationJobFilterSchema,
  ListDocumentClassificationJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListDocumentClassificationJobsRouter = t.router({
  postXAmzTargetComprehend20171127ListDocumentClassificationJobs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            DocumentClassificationJobFilterSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the jobs that are returned. You can filter jobs on their names, status, or the date and time that they were submitted. You can only set one filter at a time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDocumentClassificationJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
