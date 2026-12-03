import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FilterListSchema,
  SearchNetworkProfilesResponseSchema,
  SortListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessSearchNetworkProfilesRouter = t.router({
  postXAmzTargetAlexaForBusinessSearchNetworkProfiles: t.procedure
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
                  'The filters to use to list a specified set of network profiles. Valid filters are NetworkProfileName, Ssid, and SecurityType.',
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
                  'The sort order to use to list the specified set of network profiles. Valid sort criteria includes NetworkProfileName, Ssid, and SecurityType.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchNetworkProfilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
