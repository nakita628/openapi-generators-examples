import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EntityRecognizerFilterSchema, ListEntityRecognizersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListEntityRecognizersRouter = t.router({
  postXAmzTargetComprehend20171127ListEntityRecognizers: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            EntityRecognizerFilterSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the list of entities returned. You can filter on <code>Status</code>, <code>SubmitTimeBefore</code>, or <code>SubmitTimeAfter</code>. You can only set one filter at a time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListEntityRecognizersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
