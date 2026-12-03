import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterListSchema, SearchUsersResponseSchema, SortListSchema } from '../components'

export const postXAmzTargetAlexaForBusinessSearchUsers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.SearchUsers',
    description: 'Searches users and lists the ones that meet a set of filter and sort criteria.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
