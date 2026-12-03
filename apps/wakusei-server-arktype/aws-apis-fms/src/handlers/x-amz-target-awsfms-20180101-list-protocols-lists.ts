import { os } from '@orpc/server'
import { type } from 'arktype'
import { BooleanSchema, ListProtocolsListsResponseSchema } from '../components'

export const postXAmzTargetAWSFMS20180101ListProtocolsLists = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists',
    description: 'Returns an array of <code>ProtocolsListDataSummary</code> objects.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'DefaultLists?': type(BooleanSchema).and(
        type('unknown').describe(
          'Specifies whether the lists to retrieve are default lists owned by Firewall Manager.',
        ),
      ),
    }),
  )
  .output(ListProtocolsListsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
