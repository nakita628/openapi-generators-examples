import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  FilterListSchema,
  SearchNetworkProfilesResponseSchema,
  SortListSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessSearchNetworkProfiles = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles',
    description:
      'Searches network profiles and lists the ones that meet a set of filter and sort criteria.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(FilterListSchema).and(
        type('unknown').describe(
          'The filters to use to list a specified set of network profiles. Valid filters are NetworkProfileName, Ssid, and SecurityType.',
        ),
      ),
      'SortCriteria?': type(SortListSchema).and(
        type('unknown').describe(
          'The sort order to use to list the specified set of network profiles. Valid sort criteria includes NetworkProfileName, Ssid, and SecurityType.',
        ),
      ),
    }),
  )
  .output(SearchNetworkProfilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
