import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      IndexId: z.intersection(
        IndexIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the index for getting a list of groups mapped to users before a given ordering or timestamp identifier.',
          }),
      ),
      DataSourceId: z
        .intersection(
          DataSourceIdSchema,
          z
            .any()
            .meta({
              description:
                'The identifier of the data source for getting a list of groups mapped to users before a given ordering timestamp identifier.',
            }),
        )
        .exactOptional(),
      OrderingId: z.intersection(
        PrincipalOrderingIdSchema,
        z
          .any()
          .meta({
            description:
              'The timestamp identifier used for the latest <code>PUT</code> or <code>DELETE</code> action for mapping users to their groups.',
          }),
      ),
    }),
  )
  .output(ListGroupsOlderThanOrderingIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
