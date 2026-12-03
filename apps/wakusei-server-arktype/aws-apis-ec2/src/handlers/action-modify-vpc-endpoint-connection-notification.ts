import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

export const getActionModifyVpcEndpointConnectionNotification = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVpcEndpointConnectionNotification',
    description:
      'Modifies a connection notification for VPC endpoint or VPC endpoint service. You can change the SNS topic for the notification, or the events for which to be notified. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      ConnectionNotificationId: type('string'),
      'ConnectionNotificationArn?': type('string'),
      'ConnectionEvents?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      Action: type("'ModifyVpcEndpointConnectionNotification'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVpcEndpointConnectionNotification = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVpcEndpointConnectionNotification',
    description:
      'Modifies a connection notification for VPC endpoint or VPC endpoint service. You can change the SNS topic for the notification, or the events for which to be notified. ',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'ModifyVpcEndpointConnectionNotification'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
