import { os } from '@orpc/server'
import * as z from 'zod'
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
                'The filters to use to list a specified set of address books. The supported filter keys are DisplayName, FirstName, LastName, and AddressBookArns.',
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
                'The sort order to use in listing the specified set of contacts. The supported sort keys are DisplayName, FirstName, and LastName.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(SearchContactsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
