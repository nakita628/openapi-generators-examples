import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterListSchema, SearchContactsResponseSchema, SortListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessSearchContactsRouter = t.router({
  postXAmzTargetAlexaForBusinessSearchContacts: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
