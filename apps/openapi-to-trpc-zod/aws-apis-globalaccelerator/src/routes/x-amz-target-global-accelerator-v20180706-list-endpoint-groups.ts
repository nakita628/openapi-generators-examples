import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GenericStringSchema, ListEndpointGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListEndpointGroupsRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ListEndpointGroups: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ListenerArn: z.intersection(
          GenericStringSchema,
          z.any().meta({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
        ),
      }),
    )
    .output(ListEndpointGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
