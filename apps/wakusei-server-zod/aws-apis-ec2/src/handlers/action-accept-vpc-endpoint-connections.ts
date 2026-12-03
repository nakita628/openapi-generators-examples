import { os } from '@orpc/server'
import * as z from 'zod'
import { VpcEndpointIdSchema } from '../components'

export const getActionAcceptVpcEndpointConnections = os
  .route({
    method: 'GET',
    path: '/#Action=AcceptVpcEndpointConnections',
    description: 'Accepts connection requests to your VPC endpoint service.',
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
      Action: z.literal('AcceptVpcEndpointConnections'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAcceptVpcEndpointConnections = os
  .route({
    method: 'POST',
    path: '/#Action=AcceptVpcEndpointConnections',
    description: 'Accepts connection requests to your VPC endpoint service.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('AcceptVpcEndpointConnections'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
