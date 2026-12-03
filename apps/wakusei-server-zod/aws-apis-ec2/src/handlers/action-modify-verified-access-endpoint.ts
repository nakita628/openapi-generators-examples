import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ModifyVerifiedAccessEndpointSubnetIdListSchema,
  VerifiedAccessEndpointPortNumberSchema,
  VerifiedAccessEndpointProtocolSchema,
} from '../components'

export const getActionModifyVerifiedAccessEndpoint = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVerifiedAccessEndpoint',
    description: 'Modifies the configuration of an Amazon Web Services Verified Access endpoint.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      VerifiedAccessEndpointId: z.string(),
      VerifiedAccessGroupId: z.string().exactOptional(),
      LoadBalancerOptions: z
        .object({
          SubnetIds: z
            .intersection(
              ModifyVerifiedAccessEndpointSubnetIdListSchema,
              z.any().meta({ description: 'The IDs of the subnets.' }),
            )
            .exactOptional(),
          Protocol: z
            .intersection(
              VerifiedAccessEndpointProtocolSchema,
              z.any().meta({ description: 'The IP protocol.' }),
            )
            .exactOptional(),
          Port: z
            .intersection(
              VerifiedAccessEndpointPortNumberSchema,
              z.any().meta({ description: 'The IP port number.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Describes a load balancer when creating an Amazon Web Services Verified Access endpoint using the <code>load-balancer</code> type.',
        })
        .exactOptional(),
      NetworkInterfaceOptions: z
        .object({
          Protocol: z
            .intersection(
              VerifiedAccessEndpointProtocolSchema,
              z.any().meta({ description: 'The IP protocol.' }),
            )
            .exactOptional(),
          Port: z
            .intersection(
              VerifiedAccessEndpointPortNumberSchema,
              z.any().meta({ description: 'The IP port number.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Options for a network-interface type Verified Access endpoint.' })
        .exactOptional(),
      Description: z.string().exactOptional(),
      ClientToken: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ModifyVerifiedAccessEndpoint'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVerifiedAccessEndpoint = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVerifiedAccessEndpoint',
    description: 'Modifies the configuration of an Amazon Web Services Verified Access endpoint.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ModifyVerifiedAccessEndpoint'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
