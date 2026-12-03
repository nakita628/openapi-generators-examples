import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DomainIdSchema,
  ListUserProfilesResponseSchema,
  SortOrderSchema,
  UserProfileNameSchema,
  UserProfileSortKeySchema,
} from '../components'

export const postXAmzTargetSageMakerListUserProfiles = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListUserProfiles',
    description: 'Lists user profiles.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe('The sort order for the results. The default is Ascending.'),
      ),
      'SortBy?': type(UserProfileSortKeySchema).and(
        type('unknown').describe(
          'The parameter by which to sort the results. The default is CreationTime.',
        ),
      ),
      'DomainIdEquals?': type(DomainIdSchema).and(
        type('unknown').describe('A parameter by which to filter the results.'),
      ),
      'UserProfileNameContains?': type(UserProfileNameSchema).and(
        type('unknown').describe('A parameter by which to filter the results.'),
      ),
    }),
  )
  .output(ListUserProfilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
