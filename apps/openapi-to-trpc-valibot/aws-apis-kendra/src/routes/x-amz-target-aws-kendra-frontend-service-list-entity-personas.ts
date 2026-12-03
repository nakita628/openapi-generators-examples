import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ExperienceIdSchema, IndexIdSchema, ListEntityPersonasResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListEntityPersonasRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListEntityPersonas: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Id: v.intersect([
          ExperienceIdSchema,
          v.pipe(v.any(), v.description('The identifier of your Amazon Kendra experience.')),
        ]),
        IndexId: v.intersect([
          IndexIdSchema,
          v.pipe(
            v.any(),
            v.description('The identifier of the index for your Amazon Kendra experience.'),
          ),
        ]),
      }),
    )
    .output(ListEntityPersonasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
