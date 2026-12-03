import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterListSchema, SearchProfilesResponseSchema, SortListSchema } from '../components'

export const postXAmzTargetAlexaForBusinessSearchProfiles = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.SearchProfiles',
    description: 'Searches room profiles and lists the ones that meet a set of filter criteria.',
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
              'The filters to use to list a specified set of room profiles. Supported filter keys are ProfileName and Address. Required. ',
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
              'The sort order to use in listing the specified set of room profiles. Supported sort keys are ProfileName and Address.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(SearchProfilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
