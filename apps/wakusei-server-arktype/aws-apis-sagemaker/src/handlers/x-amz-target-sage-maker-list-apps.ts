import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AppSortKeySchema,
  DomainIdSchema,
  ListAppsResponseSchema,
  SortOrderSchema,
  SpaceNameSchema,
  UserProfileNameSchema,
} from '../components'

export const postXAmzTargetSageMakerListApps = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListApps',
    description: 'Lists apps.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe('The sort order for the results. The default is Ascending.'),
      ),
      'SortBy?': type(AppSortKeySchema).and(
        type('unknown').describe(
          'The parameter by which to sort the results. The default is CreationTime.',
        ),
      ),
      'DomainIdEquals?': type(DomainIdSchema).and(
        type('unknown').describe('A parameter to search for the domain ID.'),
      ),
      'UserProfileNameEquals?': type(UserProfileNameSchema).and(
        type('unknown').describe(
          'A parameter to search by user profile name. If <code>SpaceNameEquals</code> is set, then this value cannot be set.',
        ),
      ),
      'SpaceNameEquals?': type(SpaceNameSchema).and(
        type('unknown').describe(
          'A parameter to search by space name. If <code>UserProfileNameEquals</code> is set, then this value cannot be set.',
        ),
      ),
    }),
  )
  .output(ListAppsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
