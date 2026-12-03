import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GenericStringSchema, ListCustomRoutingPortMappingsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappings: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AcceleratorArn: z.intersection(
          GenericStringSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the accelerator to list the custom routing port mappings for.',
            }),
        ),
        EndpointGroupArn: z
          .intersection(
            GenericStringSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) of the endpoint group to list the custom routing port mappings for.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListCustomRoutingPortMappingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
