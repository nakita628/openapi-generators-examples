import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterListSchema, SearchProfilesResponseSchema, SortListSchema } from '../components'

export const postXAmzTargetAlexaForBusinessSearchProfiles = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.SearchProfiles',
    description: 'Searches room profiles and lists the ones that meet a set of filter criteria.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(FilterListSchema).and(
        type('unknown').describe(
          'The filters to use to list a specified set of room profiles. Supported filter keys are ProfileName and Address. Required. ',
        ),
      ),
      'SortCriteria?': type(SortListSchema).and(
        type('unknown').describe(
          'The sort order to use in listing the specified set of room profiles. Supported sort keys are ProfileName and Address.',
        ),
      ),
    }),
  )
  .output(SearchProfilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
