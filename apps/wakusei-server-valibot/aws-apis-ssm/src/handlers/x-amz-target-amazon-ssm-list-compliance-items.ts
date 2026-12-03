import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          ComplianceStringFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'One or more compliance filters. Use a filter to return a more specific list of results.',
            ),
          ),
        ]),
      ),
      ResourceIds: v.optional(
        v.intersect([
          ComplianceResourceIdListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID for the resources from which to get compliance information. Currently, you can only specify one resource ID.',
            ),
          ),
        ]),
      ),
      ResourceTypes: v.optional(
        v.intersect([
          ComplianceResourceTypeListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of resource from which to get compliance information. Currently, the only supported resource type is <code>ManagedInstance</code>.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListComplianceItemsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
