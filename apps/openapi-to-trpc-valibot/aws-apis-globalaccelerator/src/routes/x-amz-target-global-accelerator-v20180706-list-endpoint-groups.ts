import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GenericStringSchema, ListEndpointGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListEndpointGroupsRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ListEndpointGroups: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ListenerArn: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the listener.')),
        ]),
      }),
    )
    .output(ListEndpointGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
