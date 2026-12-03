import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConnectionNotificationIdSchema } from '../components'

export const getActionDeleteVpcEndpointConnectionNotifications = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteVpcEndpointConnectionNotifications',
    description: 'Deletes the specified VPC endpoint connection notifications.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      ConnectionNotificationId: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(ConnectionNotificationIdSchema).and('unknown')).array(),
      ),
      Action: type("'DeleteVpcEndpointConnectionNotifications'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteVpcEndpointConnectionNotifications = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteVpcEndpointConnectionNotifications',
    description: 'Deletes the specified VPC endpoint connection notifications.',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'DeleteVpcEndpointConnectionNotifications'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
