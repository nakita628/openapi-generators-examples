import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterListSchema, SearchContactsResponseSchema, SortListSchema } from '../components'

export const postXAmzTargetAlexaForBusinessSearchContacts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.SearchContacts',
    description:
      'Searches contacts and lists the ones that meet a set of filter and sort criteria.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(FilterListSchema).and(
        type('unknown').describe(
          'The filters to use to list a specified set of address books. The supported filter keys are DisplayName, FirstName, LastName, and AddressBookArns.',
        ),
      ),
      'SortCriteria?': type(SortListSchema).and(
        type('unknown').describe(
          'The sort order to use in listing the specified set of contacts. The supported sort keys are DisplayName, FirstName, and LastName.',
        ),
      ),
    }),
  )
  .output(SearchContactsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
