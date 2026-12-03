import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      IndexId: type(IndexIdSchema).and(
        type('unknown').describe(
          'The identifier of the index for getting a list of groups mapped to users before a given ordering or timestamp identifier.',
        ),
      ),
      'DataSourceId?': type(DataSourceIdSchema).and(
        type('unknown').describe(
          'The identifier of the data source for getting a list of groups mapped to users before a given ordering timestamp identifier.',
        ),
      ),
      OrderingId: type(PrincipalOrderingIdSchema).and(
        type('unknown').describe(
          'The timestamp identifier used for the latest <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
        ),
      ),
    }),
  )
  .output(ListGroupsOlderThanOrderingIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
