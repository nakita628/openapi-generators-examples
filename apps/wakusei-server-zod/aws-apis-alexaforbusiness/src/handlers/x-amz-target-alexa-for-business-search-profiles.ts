import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterListSchema, SearchProfilesResponseSchema, SortListSchema } from '../components'

export const postXAmzTargetAlexaForBusinessSearchProfiles = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.SearchProfiles',
    description: 'Searches room profiles and lists the ones that meet a set of filter criteria.',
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
                'The filters to use to list a specified set of room profiles. Supported filter keys are ProfileName and Address. Required. ',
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
                'The sort order to use in listing the specified set of room profiles. Supported sort keys are ProfileName and Address.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(SearchProfilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
