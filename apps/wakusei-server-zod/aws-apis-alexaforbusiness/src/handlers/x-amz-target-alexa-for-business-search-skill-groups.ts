import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterListSchema, SearchSkillGroupsResponseSchema, SortListSchema } from '../components'

export const postXAmzTargetAlexaForBusinessSearchSkillGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.SearchSkillGroups',
    description:
      'Searches skill groups and lists the ones that meet a set of filter and sort criteria.',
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
                'The filters to use to list a specified set of skill groups. The supported filter key is SkillGroupName. ',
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
                'The sort order to use in listing the specified set of skill groups. The supported sort key is SkillGroupName. ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(SearchSkillGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
