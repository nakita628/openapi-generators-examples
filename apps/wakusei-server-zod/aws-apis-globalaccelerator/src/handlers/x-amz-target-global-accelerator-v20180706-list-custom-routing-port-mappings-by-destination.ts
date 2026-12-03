import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GenericStringSchema,
  ListCustomRoutingPortMappingsByDestinationResponseSchema,
} from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsByDestination = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination',
    description:
      'List the port mappings for a specific EC2 instance (destination) in a VPC subnet endpoint. The response is the mappings for one destination IP address. This is useful when your subnet endpoint has mappings that span multiple custom routing accelerators in your account, or for scenarios where you only want to list the port mappings for a specific destination instance.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
