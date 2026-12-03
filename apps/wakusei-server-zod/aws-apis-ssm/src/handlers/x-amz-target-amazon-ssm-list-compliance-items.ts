import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filters: z
        .intersection(
          ComplianceStringFilterListSchema,
          z
            .any()
            .meta({
              description:
                'One or more compliance filters. Use a filter to return a more specific list of results.',
            }),
        )
        .exactOptional(),
      ResourceIds: z
        .intersection(
          ComplianceResourceIdListSchema,
          z
            .any()
            .meta({
              description:
                'The ID for the resources from which to get compliance information. Currently, you can only specify one resource ID.',
            }),
        )
        .exactOptional(),
      ResourceTypes: z
        .intersection(
          ComplianceResourceTypeListSchema,
          z
            .any()
            .meta({
              description:
                'The type of resource from which to get compliance information. Currently, the only supported resource type is <code>ManagedInstance</code>.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListComplianceItemsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
