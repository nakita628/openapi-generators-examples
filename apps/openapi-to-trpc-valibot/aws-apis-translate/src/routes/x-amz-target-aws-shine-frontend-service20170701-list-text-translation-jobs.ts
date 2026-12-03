import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListTextTranslationJobsResponseSchema,
  TextTranslationJobFilterSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701ListTextTranslationJobsRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701ListTextTranslationJobs: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filter: v.intersect([
            TextTranslationJobFilterSchema,
            v.pipe(
              v.any(),
              v.description(
                'The parameters that specify which batch translation jobs to retrieve. Filters include job name, job status, and submission time. You can only set one filter at a time.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListTextTranslationJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
