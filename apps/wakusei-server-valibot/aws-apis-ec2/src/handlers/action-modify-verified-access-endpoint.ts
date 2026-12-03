import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      VerifiedAccessEndpointId: v.string(),
      VerifiedAccessGroupId: v.optional(v.string()),
      LoadBalancerOptions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              SubnetIds: v.intersect([
                ModifyVerifiedAccessEndpointSubnetIdListSchema,
                v.pipe(v.any(), v.description('The IDs of the subnets.')),
              ]),
              Protocol: v.intersect([
                VerifiedAccessEndpointProtocolSchema,
                v.pipe(v.any(), v.description('The IP protocol.')),
              ]),
              Port: v.intersect([
                VerifiedAccessEndpointPortNumberSchema,
                v.pipe(v.any(), v.description('The IP port number.')),
              ]),
            }),
          ),
          v.description(
            'Describes a load balancer when creating an Amazon Web Services Verified Access endpoint using the <code>load-balancer</code> type.',
          ),
        ),
      ),
      NetworkInterfaceOptions: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Protocol: v.intersect([
                VerifiedAccessEndpointProtocolSchema,
                v.pipe(v.any(), v.description('The IP protocol.')),
              ]),
              Port: v.intersect([
                VerifiedAccessEndpointPortNumberSchema,
                v.pipe(v.any(), v.description('The IP port number.')),
              ]),
            }),
          ),
          v.description('Options for a network-interface type Verified Access endpoint.'),
        ),
      ),
      Description: v.optional(v.string()),
      ClientToken: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ModifyVerifiedAccessEndpoint'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('ModifyVerifiedAccessEndpoint'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
