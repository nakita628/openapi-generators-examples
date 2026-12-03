import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListServicesByNamespaceResponseSchema, StringSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113ListServicesByNamespace = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.ListServicesByNamespace',
    description:
      'This operation lists all of the services that are associated with a Cloud Map namespace. This list might include services in different clusters. In contrast, <code>ListServices</code> can only list services in one cluster at a time. If you need to filter the list of services in a single cluster by various parameters, use <code>ListServices</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      namespace: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The namespace name or full Amazon Resource Name (ARN) of the Cloud Map namespace to list the services in.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
          ),
        ),
      ]),
    }),
  )
  .output(ListServicesByNamespaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
