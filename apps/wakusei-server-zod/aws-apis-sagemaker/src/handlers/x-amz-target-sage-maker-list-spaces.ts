import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DomainIdSchema,
  ListSpacesResponseSchema,
  SortOrderSchema,
  SpaceNameSchema,
  SpaceSortKeySchema,
} from '../components'

export const postXAmzTargetSageMakerListSpaces = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListSpaces',
    description: 'Lists spaces.',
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
            .meta({
              description: 'The sort order for the results. The default is <code>Ascending</code>.',
            }),
        )
        .exactOptional(),
      SortBy: z
        .intersection(
          SpaceSortKeySchema,
          z
            .any()
            .meta({
              description:
                'The parameter by which to sort the results. The default is <code>CreationTime</code>.',
            }),
        )
        .exactOptional(),
      DomainIdEquals: z
        .intersection(
          DomainIdSchema,
          z.any().meta({ description: 'A parameter to search for the Domain ID.' }),
        )
        .exactOptional(),
      SpaceNameContains: z
        .intersection(
          SpaceNameSchema,
          z.any().meta({ description: 'A parameter by which to filter the results.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListSpacesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
