import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(
            v.any(),
            v.description('The sort order for the results. The default is <code>Ascending</code>.'),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          SpaceSortKeySchema,
          v.pipe(
            v.any(),
            v.description(
              'The parameter by which to sort the results. The default is <code>CreationTime</code>.',
            ),
          ),
        ]),
      ),
      DomainIdEquals: v.optional(
        v.intersect([
          DomainIdSchema,
          v.pipe(v.any(), v.description('A parameter to search for the Domain ID.')),
        ]),
      ),
      SpaceNameContains: v.optional(
        v.intersect([
          SpaceNameSchema,
          v.pipe(v.any(), v.description('A parameter by which to filter the results.')),
        ]),
      ),
    }),
  )
  .output(ListSpacesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
