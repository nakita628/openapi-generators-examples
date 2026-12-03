import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IndexIdSchema, ListAccessControlConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListAccessControlConfigurationsRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListAccessControlConfigurations: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        IndexId: z.intersection(
          IndexIdSchema,
          z
            .any()
            .meta({
              description: 'The identifier of the index for the access control configuration.',
            }),
        ),
      }),
    )
    .output(ListAccessControlConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
