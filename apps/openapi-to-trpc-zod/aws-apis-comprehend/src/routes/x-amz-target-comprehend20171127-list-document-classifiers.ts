import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DocumentClassifierFilterSchema,
  ListDocumentClassifiersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListDocumentClassifiersRouter = t.router({
  postXAmzTargetComprehend20171127ListDocumentClassifiers: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            DocumentClassifierFilterSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the jobs that are returned. You can filter jobs on their name, status, or the date and time that they were submitted. You can only set one filter at a time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDocumentClassifiersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
