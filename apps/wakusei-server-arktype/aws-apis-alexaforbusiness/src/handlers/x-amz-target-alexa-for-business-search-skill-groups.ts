import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(FilterListSchema).and(
        type('unknown').describe(
          'The filters to use to list a specified set of skill groups. The supported filter key is SkillGroupName. ',
        ),
      ),
      'SortCriteria?': type(SortListSchema).and(
        type('unknown').describe(
          'The sort order to use in listing the specified set of skill groups. The supported sort key is SkillGroupName. ',
        ),
      ),
    }),
  )
  .output(SearchSkillGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
