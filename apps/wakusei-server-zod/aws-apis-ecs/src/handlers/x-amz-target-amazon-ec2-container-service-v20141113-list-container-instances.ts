import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ContainerInstanceStatusSchema,
  ListContainerInstancesResponseSchema,
  StringSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113ListContainerInstances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListContainerInstances',
    description:
      'Returns a list of container instances in a specified cluster. You can filter the results of a <code>ListContainerInstances</code> operation with cluster query language statements inside the <code>filter</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-query-language.html">Cluster Query Language</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      cluster: z
        .intersection(
          StringSchema,
          z
            .any()
            .meta({
              description:
                'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the container instances to list. If you do not specify a cluster, the default cluster is assumed.',
            }),
        )
        .exactOptional(),
      filter: z
        .intersection(
          StringSchema,
          z
            .any()
            .meta({
              description:
                'You can filter the results of a <code>ListContainerInstances</code> operation with cluster query language statements. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-query-language.html">Cluster Query Language</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
            }),
        )
        .exactOptional(),
      status: z
        .intersection(
          ContainerInstanceStatusSchema,
          z
            .any()
            .meta({
              description:
                "Filters the container instances by status. For example, if you specify the <code>DRAINING</code> status, the results include only container instances that have been set to <code>DRAINING</code> using <a>UpdateContainerInstancesState</a>. If you don't specify this parameter, the default is to include container instances set to all states other than <code>INACTIVE</code>.",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListContainerInstancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
