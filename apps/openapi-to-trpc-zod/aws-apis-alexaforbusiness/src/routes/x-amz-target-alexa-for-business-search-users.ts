import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterListSchema, SearchUsersResponseSchema, SortListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessSearchUsersRouter = t.router({
  postXAmzTargetAlexaForBusinessSearchUsers: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  'The filters to use for listing a specific set of users. Required. Supported filter keys are UserId, FirstName, LastName, Email, and EnrollmentStatus.',
              }),
          )
          .exactOptional(),
        SortCriteria: z
          .intersection(
            SortListSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order to use in listing the filtered set of users. Required. Supported sort keys are UserId, FirstName, LastName, Email, and EnrollmentStatus.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchUsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
