import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InclusionProtectionFiltersSchema, ListProtectionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616ListProtectionsRouter = t.router({
  postXAmzTargetAWSShield20160616ListProtections: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          InclusionFilters: v.intersect([
            InclusionProtectionFiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                'Narrows the set of protections that the call retrieves. You can retrieve a single protection by providing its name or the ARN (Amazon Resource Name) of its protected resource. You can also retrieve all protections for a specific resource type. You can provide up to one criteria per filter type. Shield Advanced returns protections that exactly match all of the filter criteria that you provide.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListProtectionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
