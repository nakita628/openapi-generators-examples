import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(
            v.any(),
            v.description('The sort order for the results. The default is Ascending.'),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          AppSortKeySchema,
          v.pipe(
            v.any(),
            v.description(
              'The parameter by which to sort the results. The default is CreationTime.',
            ),
          ),
        ]),
      ),
      DomainIdEquals: v.optional(
        v.intersect([
          DomainIdSchema,
          v.pipe(v.any(), v.description('A parameter to search for the domain ID.')),
        ]),
      ),
      UserProfileNameEquals: v.optional(
        v.intersect([
          UserProfileNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'A parameter to search by user profile name. If <code>SpaceNameEquals</code> is set, then this value cannot be set.',
            ),
          ),
        ]),
      ),
      SpaceNameEquals: v.optional(
        v.intersect([
          SpaceNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'A parameter to search by space name. If <code>UserProfileNameEquals</code> is set, then this value cannot be set.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListAppsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
