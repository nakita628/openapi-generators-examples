import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      SortBy: v.optional(
        v.intersect([
          ListWorkforcesSortByOptionsSchema,
          v.pipe(
            v.any(),
            v.description('Sort workforces using the workforce name or creation date.'),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(v.any(), v.description('Sort workforces in ascending or descending order.')),
        ]),
      ),
      NameContains: v.optional(
        v.intersect([
          WorkforceNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter you can use to search for workforces using part of the workforce name.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListWorkforcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
