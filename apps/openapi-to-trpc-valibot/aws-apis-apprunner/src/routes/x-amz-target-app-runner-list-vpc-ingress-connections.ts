import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListVpcIngressConnectionsFilterSchema,
  ListVpcIngressConnectionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerListVpcIngressConnectionsRouter = t.router({
  postXAmzTargetAppRunnerListVpcIngressConnections: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filter: v.intersect([
            ListVpcIngressConnectionsFilterSchema,
            v.pipe(
              v.any(),
              v.description(
                'The VPC Ingress Connections to be listed based on either the Service Arn or Vpc Endpoint Id, or both.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListVpcIngressConnectionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
