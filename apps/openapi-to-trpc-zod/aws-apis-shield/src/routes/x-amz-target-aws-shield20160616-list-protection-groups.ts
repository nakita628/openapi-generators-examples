import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  InclusionProtectionGroupFiltersSchema,
  ListProtectionGroupsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616ListProtectionGroupsRouter = t.router({
  postXAmzTargetAWSShield20160616ListProtectionGroups: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        InclusionFilters: z
          .intersection(
            InclusionProtectionGroupFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'Narrows the set of protection groups that the call retrieves. You can retrieve a single protection group by its name and you can retrieve all protection groups that are configured with specific pattern or aggregation settings. You can provide up to one criteria per filter type. Shield Advanced returns the protection groups that exactly match all of the search criteria that you provide.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListProtectionGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
