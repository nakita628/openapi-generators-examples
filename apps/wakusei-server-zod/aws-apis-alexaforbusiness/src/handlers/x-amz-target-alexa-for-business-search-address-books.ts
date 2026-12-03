import { os } from '@orpc/server'
import * as z from 'zod'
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
                'The filters to use to list a specified set of address books. The supported filter key is AddressBookName.',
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
                'The sort order to use in listing the specified set of address books. The supported sort key is AddressBookName.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(SearchAddressBooksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
