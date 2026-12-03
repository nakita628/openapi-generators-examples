import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GenericStringSchema,
  ListCustomRoutingPortMappingsByDestinationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsByDestinationRouter =
  t.router({
    postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsByDestination: t.procedure
      .input(
        v.object({
          MaxResults: v.optional(v.string()),
          NextToken: v.optional(v.string()),
          EndpointId: v.intersect([
            GenericStringSchema,
            v.pipe(v.any(), v.description('The ID for the virtual private cloud (VPC) subnet.')),
          ]),
          DestinationAddress: v.intersect([
            GenericStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The endpoint IP address in a virtual private cloud (VPC) subnet for which you want to receive back port mappings.',
              ),
            ),
          ]),
        }),
      )
      .output(ListCustomRoutingPortMappingsByDestinationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
