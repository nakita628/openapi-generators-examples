import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DataSourceIdSchema,
  IndexIdSchema,
  ListGroupsOlderThanOrderingIdResponseSchema,
  PrincipalOrderingIdSchema,
} from '../components'

export const postXAmzTargetAWSKendraFrontendServiceListGroupsOlderThanOrderingId = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.ListGroupsOlderThanOrderingId',
    description:
      '<p>Provides a list of groups that are mapped to users before a given ordering or timestamp identifier.</p> <p> <code>ListGroupsOlderThanOrderingId</code> is currently not supported in the Amazon Web Services GovCloud (US-West) region.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      IndexId: v.intersect([
        IndexIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the index for getting a list of groups mapped to users before a given ordering or timestamp identifier.',
          ),
        ),
      ]),
      DataSourceId: v.optional(
        v.intersect([
          DataSourceIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of the data source for getting a list of groups mapped to users before a given ordering timestamp identifier.',
            ),
          ),
        ]),
      ),
      OrderingId: v.intersect([
        PrincipalOrderingIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timestamp identifier used for the latest <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
          ),
        ),
      ]),
    }),
  )
  .output(ListGroupsOlderThanOrderingIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
