import { os } from '@orpc/server'
import * as v from 'valibot'
import { GenericStringSchema, ListCustomRoutingPortMappingsResponseSchema } from '../components'

export const postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingPortMappings',
    description:
      "<p>Provides a complete mapping from the public accelerator IP address and port to destination EC2 instance IP addresses and ports in the virtual public cloud (VPC) subnet endpoint for a custom routing accelerator. For each subnet endpoint that you add, Global Accelerator creates a new static port mapping for the accelerator. The port mappings don't change after Global Accelerator generates them, so you can retrieve and cache the full mapping on your servers. </p> <p>If you remove a subnet from your accelerator, Global Accelerator removes (reclaims) the port mappings. If you add a subnet to your accelerator, Global Accelerator creates new port mappings (the existing ones don't change). If you add or remove EC2 instances in your subnet, the port mappings don't change, because the mappings are created when you add the subnet to Global Accelerator.</p> <p>The mappings also include a flag for each destination denoting which destination IP addresses and ports are allowed or denied traffic.</p>",
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
