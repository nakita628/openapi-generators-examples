import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IndexIdSchema, ListExperiencesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListExperiencesRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListExperiences: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        IndexId: v.intersect([
          IndexIdSchema,
          v.pipe(
            v.any(),
            v.description('The identifier of the index for your Amazon Kendra experience.'),
          ),
        ]),
      }),
    )
    .output(ListExperiencesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
