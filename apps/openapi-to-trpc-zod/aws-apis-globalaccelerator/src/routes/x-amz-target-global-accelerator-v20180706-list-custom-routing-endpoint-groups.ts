import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GenericStringSchema, ListCustomRoutingEndpointGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingEndpointGroupsRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingEndpointGroups: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ListenerArn: z.intersection(
          GenericStringSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the listener to list endpoint groups for.',
            }),
        ),
      }),
    )
    .output(ListCustomRoutingEndpointGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
