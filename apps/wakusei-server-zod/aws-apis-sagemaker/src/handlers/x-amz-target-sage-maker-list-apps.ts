import { os } from '@orpc/server'
import * as z from 'zod'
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
          AppSortKeySchema,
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
          z.any().meta({ description: 'A parameter to search for the domain ID.' }),
        )
        .exactOptional(),
      UserProfileNameEquals: z
        .intersection(
          UserProfileNameSchema,
          z
            .any()
            .meta({
              description:
                'A parameter to search by user profile name. If <code>SpaceNameEquals</code> is set, then this value cannot be set.',
            }),
        )
        .exactOptional(),
      SpaceNameEquals: z
        .intersection(
          SpaceNameSchema,
          z
            .any()
            .meta({
              description:
                'A parameter to search by space name. If <code>UserProfileNameEquals</code> is set, then this value cannot be set.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListAppsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
