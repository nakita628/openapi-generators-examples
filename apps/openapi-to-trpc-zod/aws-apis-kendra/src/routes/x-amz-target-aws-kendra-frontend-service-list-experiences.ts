import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IndexIdSchema, ListExperiencesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListExperiencesRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListExperiences: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        IndexId: z.intersection(
          IndexIdSchema,
          z
            .any()
            .meta({
              description: 'The identifier of the index for your Amazon Kendra experience.',
            }),
        ),
      }),
    )
    .output(ListExperiencesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
