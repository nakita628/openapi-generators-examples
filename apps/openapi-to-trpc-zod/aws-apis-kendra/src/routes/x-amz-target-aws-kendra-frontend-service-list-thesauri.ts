import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IndexIdSchema, ListThesauriResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListThesauriRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListThesauri: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        IndexId: z.intersection(
          IndexIdSchema,
          z.any().meta({ description: 'The identifier of the index with one or more thesauri.' }),
        ),
      }),
    )
    .output(ListThesauriResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
