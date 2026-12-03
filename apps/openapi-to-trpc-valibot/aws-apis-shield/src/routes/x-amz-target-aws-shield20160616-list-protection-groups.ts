import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  InclusionProtectionGroupFiltersSchema,
  ListProtectionGroupsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616ListProtectionGroupsRouter = t.router({
  postXAmzTargetAWSShield20160616ListProtectionGroups: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          InclusionFilters: v.intersect([
            InclusionProtectionGroupFiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                'Narrows the set of protection groups that the call retrieves. You can retrieve a single protection group by its name and you can retrieve all protection groups that are configured with specific pattern or aggregation settings. You can provide up to one criteria per filter type. Shield Advanced returns the protection groups that exactly match all of the search criteria that you provide.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListProtectionGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
