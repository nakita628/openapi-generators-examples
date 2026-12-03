import { os } from '@orpc/server'
import * as z from 'zod'
import { VpcEndpointServiceIdSchema } from '../components'

export const getActionDeleteVpcEndpointServiceConfigurations = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVpcEndpointServiceConfigurations',
    description:
      'Deletes the specified VPC endpoint service configurations. Before you can delete an endpoint service configuration, you must reject any <code>Available</code> or <code>PendingAcceptance</code> interface endpoint connections that are attached to the service.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      ServiceId: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.intersection(VpcEndpointServiceIdSchema, z.any())),
      ),
      Action: z.literal('DeleteVpcEndpointServiceConfigurations'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteVpcEndpointServiceConfigurations = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteVpcEndpointServiceConfigurations',
    description:
      'Deletes the specified VPC endpoint service configurations. Before you can delete an endpoint service configuration, you must reject any <code>Available</code> or <code>PendingAcceptance</code> interface endpoint connections that are attached to the service.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteVpcEndpointServiceConfigurations'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
