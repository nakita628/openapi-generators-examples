import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GenericStringSchema, ListCustomRoutingPortMappingsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappings: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        AcceleratorArn: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the accelerator to list the custom routing port mappings for.',
            ),
          ),
        ]),
        EndpointGroupArn: v.optional(
          v.intersect([
            GenericStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Amazon Resource Name (ARN) of the endpoint group to list the custom routing port mappings for.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListCustomRoutingPortMappingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
