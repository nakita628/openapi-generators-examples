import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterListSchema, SearchAddressBooksResponseSchema, SortListSchema } from '../components'

export const postXAmzTargetAlexaForBusinessSearchAddressBooks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.SearchAddressBooks',
    description:
      'Searches address books and lists the ones that meet a set of filter and sort criteria.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(FilterListSchema).and(
        type('unknown').describe(
          'The filters to use to list a specified set of address books. The supported filter key is AddressBookName.',
        ),
      ),
      'SortCriteria?': type(SortListSchema).and(
        type('unknown').describe(
          'The sort order to use in listing the specified set of address books. The supported sort key is AddressBookName.',
        ),
      ),
    }),
  )
  .output(SearchAddressBooksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
