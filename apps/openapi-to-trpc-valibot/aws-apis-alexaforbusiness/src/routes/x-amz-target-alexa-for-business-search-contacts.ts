import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterListSchema, SearchContactsResponseSchema, SortListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessSearchContactsRouter = t.router({
  postXAmzTargetAlexaForBusinessSearchContacts: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filters: v.intersect([
            FilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                'The filters to use to list a specified set of address books. The supported filter keys are DisplayName, FirstName, LastName, and AddressBookArns.',
              ),
            ),
          ]),
          SortCriteria: v.intersect([
            SortListSchema,
            v.pipe(
              v.any(),
              v.description(
                'The sort order to use in listing the specified set of contacts. The supported sort keys are DisplayName, FirstName, and LastName.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(SearchContactsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
