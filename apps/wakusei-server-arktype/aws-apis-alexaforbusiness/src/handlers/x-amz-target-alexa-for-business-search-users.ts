import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterListSchema, SearchUsersResponseSchema, SortListSchema } from '../components'

export const postXAmzTargetAlexaForBusinessSearchUsers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.SearchUsers',
    description: 'Searches users and lists the ones that meet a set of filter and sort criteria.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(FilterListSchema).and(
        type('unknown').describe(
          'The filters to use for listing a specific set of users. Required. Supported filter keys are UserId, FirstName, LastName, Email, and EnrollmentStatus.',
        ),
      ),
      'SortCriteria?': type(SortListSchema).and(
        type('unknown').describe(
          'The sort order to use in listing the filtered set of users. Required. Supported sort keys are UserId, FirstName, LastName, Email, and EnrollmentStatus.',
        ),
      ),
    }),
  )
  .output(SearchUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
