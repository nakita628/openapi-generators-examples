import { os } from '@orpc/server'
import * as z from 'zod'
import { VpcEndpointIdSchema } from '../components'

export const getActionRejectVpcEndpointConnections = os
  .route({
    method: 'GET',
    path: '/#Action=RejectVpcEndpointConnections',
    description: 'Rejects VPC endpoint connection requests to your VPC endpoint service.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      ServiceId: z.string(),
      VpcEndpointId: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(VpcEndpointIdSchema, z.any())),
      ),
      Action: z.literal('RejectVpcEndpointConnections'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRejectVpcEndpointConnections = os
  .route({
    method: 'POST',
    path: '/#Action=RejectVpcEndpointConnections',
    description: 'Rejects VPC endpoint connection requests to your VPC endpoint service.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('RejectVpcEndpointConnections'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
