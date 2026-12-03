import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterListSchema, SearchAddressBooksResponseSchema, SortListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessSearchAddressBooksRouter = t.router({
  postXAmzTargetAlexaForBusinessSearchAddressBooks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
