import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListWorkforcesResponseSchema,
  ListWorkforcesSortByOptionsSchema,
  SortOrderSchema,
  WorkforceNameSchema,
} from '../components'

export const postXAmzTargetSageMakerListWorkforces = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListWorkforces',
    description:
      'Use this operation to list all private and vendor workforces in an Amazon Web Services Region. Note that you can only have one private workforce per Amazon Web Services Region.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'SortBy?': type(ListWorkforcesSortByOptionsSchema).and(
        type('unknown').describe('Sort workforces using the workforce name or creation date.'),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe('Sort workforces in ascending or descending order.'),
      ),
      'NameContains?': type(WorkforceNameSchema).and(
        type('unknown').describe(
          'A filter you can use to search for workforces using part of the workforce name.',
        ),
      ),
    }),
  )
  .output(ListWorkforcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
