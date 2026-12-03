import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ContainerInstanceStatusSchema,
  ListContainerInstancesResponseSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113ListContainerInstancesRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113ListContainerInstances: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          cluster: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The short name or full Amazon Resource Name (ARN) of the cluster that hosts the container instances to list. If you do not specify a cluster, the default cluster is assumed.',
              ),
            ),
          ]),
          filter: v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'You can filter the results of a <code>ListContainerInstances</code> operation with cluster query language statements. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/cluster-query-language.html">Cluster Query Language</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.',
              ),
            ),
          ]),
          status: v.intersect([
            ContainerInstanceStatusSchema,
            v.pipe(
              v.any(),
              v.description(
                "Filters the container instances by status. For example, if you specify the <code>DRAINING</code> status, the results include only container instances that have been set to <code>DRAINING</code> using <a>UpdateContainerInstancesState</a>. If you don't specify this parameter, the default is to include container instances set to all states other than <code>INACTIVE</code>.",
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListContainerInstancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
