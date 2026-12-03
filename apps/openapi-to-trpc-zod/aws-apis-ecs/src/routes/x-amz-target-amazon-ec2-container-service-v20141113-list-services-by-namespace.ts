import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListServicesByNamespaceResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113ListServicesByNamespaceRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListServicesByNamespace: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        namespace: z.intersection(
          StringSchema,
          z
            .any()
            .meta({
              description:
                '<p>The namespace name or full Amazon Resource Name (ARN) of the Cloud Map namespace to list the services in.</p> <p>Tasks that run in a namespace can use short names to connect to services in the namespace. Tasks can connect to services across all of the clusters in the namespace. Tasks connect through a managed proxy container that collects logs and metrics for increased visibility. Only the tasks that Amazon ECS services create are supported with Service Connect. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-connect.html">Service Connect</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
            }),
        ),
      }),
    )
    .output(ListServicesByNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
