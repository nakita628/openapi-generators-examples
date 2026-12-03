import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListVpcIngressConnectionsFilterSchema,
  ListVpcIngressConnectionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerListVpcIngressConnectionsRouter = t.router({
  postXAmzTargetAppRunnerListVpcIngressConnections: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            ListVpcIngressConnectionsFilterSchema,
            z
              .any()
              .meta({
                description:
                  'The VPC Ingress Connections to be listed based on either the Service Arn or Vpc Endpoint Id, or both.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListVpcIngressConnectionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
