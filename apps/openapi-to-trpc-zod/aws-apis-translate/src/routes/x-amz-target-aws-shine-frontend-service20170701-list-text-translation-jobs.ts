import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListTextTranslationJobsResponseSchema,
  TextTranslationJobFilterSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701ListTextTranslationJobsRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701ListTextTranslationJobs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            TextTranslationJobFilterSchema,
            z
              .any()
              .meta({
                description:
                  'The parameters that specify which batch translation jobs to retrieve. Filters include job name, job status, and submission time. You can only set one filter at a time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListTextTranslationJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
