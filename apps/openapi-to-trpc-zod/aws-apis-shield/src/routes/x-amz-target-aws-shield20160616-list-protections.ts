import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InclusionProtectionFiltersSchema, ListProtectionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616ListProtectionsRouter = t.router({
  postXAmzTargetAWSShield20160616ListProtections: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        InclusionFilters: z
          .intersection(
            InclusionProtectionFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'Narrows the set of protections that the call retrieves. You can retrieve a single protection by providing its name or the ARN (Amazon Resource Name) of its protected resource. You can also retrieve all protections for a specific resource type. You can provide up to one criteria per filter type. Shield Advanced returns protections that exactly match all of the filter criteria that you provide.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListProtectionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
