import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          FilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The filters to use to list a specified set of address books. The supported filter keys are DisplayName, FirstName, LastName, and AddressBookArns.',
            ),
          ),
        ]),
      ),
      SortCriteria: v.optional(
        v.intersect([
          SortListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The sort order to use in listing the specified set of contacts. The supported sort keys are DisplayName, FirstName, and LastName.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(SearchContactsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
