import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeClustersResponseSchema, FiltersSchema } from '../components'

export const postXAmzTargetBaldrApiServiceDescribeClusters = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=BaldrApiService.DescribeClusters',
    description:
      '<p>Gets information about AWS CloudHSM clusters.</p> <p>This is a paginated operation, which means that each response might contain only a subset of all the clusters. When the response contains only a subset of clusters, it includes a <code>NextToken</code> value. Use this value in a subsequent <code>DescribeClusters</code> request to get more clusters. When you receive a response with no <code>NextToken</code> (or an empty or null value), that means there are no more clusters to get.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filters: z
        .intersection(
          FiltersSchema,
          z
            .any()
            .meta({
              description:
                '<p>One or more filters to limit the items returned in the response.</p> <p>Use the <code>clusterIds</code> filter to return only the specified clusters. Specify clusters by their cluster identifier (ID).</p> <p>Use the <code>vpcIds</code> filter to return only the clusters in the specified virtual private clouds (VPCs). Specify VPCs by their VPC identifier (ID).</p> <p>Use the <code>states</code> filter to return only clusters that match the specified state.</p>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeClustersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
