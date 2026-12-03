import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ComplianceResourceIdListSchema,
  ComplianceResourceTypeListSchema,
  ComplianceStringFilterListSchema,
  ListComplianceItemsResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMListComplianceItems = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.ListComplianceItems',
    description:
      'For a specified resource ID, this API operation returns a list of compliance statuses for different resource types. Currently, you can only specify one resource ID per call. List results depend on the criteria specified in the filter.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(ComplianceStringFilterListSchema).and(
        type('unknown').describe(
          'One or more compliance filters. Use a filter to return a more specific list of results.',
        ),
      ),
      'ResourceIds?': type(ComplianceResourceIdListSchema).and(
        type('unknown').describe(
          'The ID for the resources from which to get compliance information. Currently, you can only specify one resource ID.',
        ),
      ),
      'ResourceTypes?': type(ComplianceResourceTypeListSchema).and(
        type('unknown').describe(
          'The type of resource from which to get compliance information. Currently, the only supported resource type is <code>ManagedInstance</code>.',
        ),
      ),
    }),
  )
  .output(ListComplianceItemsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
