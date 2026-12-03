import { os } from '@orpc/server'
import * as v from 'valibot'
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
          UserProfileSortKeySchema,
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
          v.pipe(v.any(), v.description('A parameter by which to filter the results.')),
        ]),
      ),
      UserProfileNameContains: v.optional(
        v.intersect([
          UserProfileNameSchema,
          v.pipe(v.any(), v.description('A parameter by which to filter the results.')),
        ]),
      ),
    }),
  )
  .output(ListUserProfilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
