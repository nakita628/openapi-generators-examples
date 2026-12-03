import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FilterListSchema,
  SearchNetworkProfilesResponseSchema,
  SortListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessSearchNetworkProfilesRouter = t.router({
  postXAmzTargetAlexaForBusinessSearchNetworkProfiles: t.procedure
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
                'The filters to use to list a specified set of network profiles. Valid filters are NetworkProfileName, Ssid, and SecurityType.',
              ),
            ),
          ]),
          SortCriteria: v.intersect([
            SortListSchema,
            v.pipe(
              v.any(),
              v.description(
                'The sort order to use to list the specified set of network profiles. Valid sort criteria includes NetworkProfileName, Ssid, and SecurityType.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(SearchNetworkProfilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
