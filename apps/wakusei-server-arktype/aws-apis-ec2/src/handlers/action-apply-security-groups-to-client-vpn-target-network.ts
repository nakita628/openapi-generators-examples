import { os } from '@orpc/server'
import { type } from 'arktype'
import { SecurityGroupIdSchema } from '../components'

export const getActionApplySecurityGroupsToClientVpnTargetNetwork = os
  .route({
    method: 'GET',
    path: '/#Action=ApplySecurityGroupsToClientVpnTargetNetwork',
    description:
      'Applies a security group to the association between the target network and the Client VPN endpoint. This action replaces the existing security groups with the specified security groups.',
    successDescription: 'Success',
  })
  .input(
    type({
      ClientVpnEndpointId: type('string'),
      VpcId: type('string'),
      SecurityGroupId: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(SecurityGroupIdSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ApplySecurityGroupsToClientVpnTargetNetwork'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionApplySecurityGroupsToClientVpnTargetNetwork = os
  .route({
    method: 'POST',
    path: '/#Action=ApplySecurityGroupsToClientVpnTargetNetwork',
    description:
      'Applies a security group to the association between the target network and the Client VPN endpoint. This action replaces the existing security groups with the specified security groups.',
    successDescription: 'Success',
  })
  .input(
    type({
      Action: type("'ApplySecurityGroupsToClientVpnTargetNetwork'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
