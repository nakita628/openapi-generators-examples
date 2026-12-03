import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GenericStringSchema,
  ListCustomRoutingPortMappingsByDestinationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsByDestinationRouter =
  t.router({
    postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsByDestination: t.procedure
      .input(
        z.object({
          MaxResults: z.string().exactOptional(),
          NextToken: z.string().exactOptional(),
          EndpointId: z.intersection(
            GenericStringSchema,
            z.any().meta({ description: 'The ID for the virtual private cloud (VPC) subnet.' }),
          ),
          DestinationAddress: z.intersection(
            GenericStringSchema,
            z
              .any()
              .meta({
                description:
                  'The endpoint IP address in a virtual private cloud (VPC) subnet for which you want to receive back port mappings.',
              }),
          ),
        }),
      )
      .output(ListCustomRoutingPortMappingsByDestinationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
