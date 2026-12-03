import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IndexIdSchema, ListFaqsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListFaqsRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListFaqs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        IndexId: z.intersection(
          IndexIdSchema,
          z.any().meta({ description: 'The index that contains the FAQ lists.' }),
        ),
      }),
    )
    .output(ListFaqsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
