import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      SortOrder: z
        .intersection(
          SortOrderSchema,
          z
            .any()
            .meta({ description: 'The sort order for the results. The default is Ascending.' }),
        )
        .exactOptional(),
      SortBy: z
        .intersection(
          UserProfileSortKeySchema,
          z
            .any()
            .meta({
              description:
                'The parameter by which to sort the results. The default is CreationTime.',
            }),
        )
        .exactOptional(),
      DomainIdEquals: z
        .intersection(
          DomainIdSchema,
          z.any().meta({ description: 'A parameter by which to filter the results.' }),
        )
        .exactOptional(),
      UserProfileNameContains: z
        .intersection(
          UserProfileNameSchema,
          z.any().meta({ description: 'A parameter by which to filter the results.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListUserProfilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
