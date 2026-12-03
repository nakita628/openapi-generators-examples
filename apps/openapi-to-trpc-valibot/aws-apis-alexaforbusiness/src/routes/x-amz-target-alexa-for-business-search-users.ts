import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterListSchema, SearchUsersResponseSchema, SortListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessSearchUsersRouter = t.router({
  postXAmzTargetAlexaForBusinessSearchUsers: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filters: v.intersect([
            FilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                'The filters to use for listing a specific set of users. Required. Supported filter keys are UserId, FirstName, LastName, Email, and EnrollmentStatus.',
              ),
            ),
          ]),
          SortCriteria: v.intersect([
            SortListSchema,
            v.pipe(
              v.any(),
              v.description(
                'The sort order to use in listing the filtered set of users. Required. Supported sort keys are UserId, FirstName, LastName, Email, and EnrollmentStatus.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(SearchUsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
