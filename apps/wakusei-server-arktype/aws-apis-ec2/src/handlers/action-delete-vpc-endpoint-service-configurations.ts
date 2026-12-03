import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      ServiceId: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(VpcEndpointServiceIdSchema).and('unknown')).array(),
      ),
      Action: type("'DeleteVpcEndpointServiceConfigurations'"),
      Version: type("'2016-11-15'"),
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
    type({
      Action: type("'DeleteVpcEndpointServiceConfigurations'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
