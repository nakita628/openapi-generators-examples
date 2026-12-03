import { os } from '@orpc/server'
import * as z from 'zod'
import {
  FilterListSchema,
  SearchNetworkProfilesResponseSchema,
  SortListSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessSearchNetworkProfiles = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.SearchNetworkProfiles',
    description:
      'Searches network profiles and lists the ones that meet a set of filter and sort criteria.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
