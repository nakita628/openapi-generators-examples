import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ServiceId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.intersect([VpcEndpointServiceIdSchema, v.any()])),
      ),
      Action: v.literal('DeleteVpcEndpointServiceConfigurations'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('DeleteVpcEndpointServiceConfigurations'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
