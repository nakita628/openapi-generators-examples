import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IndexIdSchema, ListAccessControlConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListAccessControlConfigurationsRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListAccessControlConfigurations: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        IndexId: v.intersect([
          IndexIdSchema,
          v.pipe(
            v.any(),
            v.description('The identifier of the index for the access control configuration.'),
          ),
        ]),
      }),
    )
    .output(ListAccessControlConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
