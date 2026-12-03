import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DocumentClassificationJobFilterSchema,
  ListDocumentClassificationJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListDocumentClassificationJobsRouter = t.router({
  postXAmzTargetComprehend20171127ListDocumentClassificationJobs: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filter: v.intersect([
            DocumentClassificationJobFilterSchema,
            v.pipe(
              v.any(),
              v.description(
                'Filters the jobs that are returned. You can filter jobs on their names, status, or the date and time that they were submitted. You can only set one filter at a time.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListDocumentClassificationJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
