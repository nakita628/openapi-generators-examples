import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDisassociateClientVpnTargetNetwork = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateClientVpnTargetNetwork',
    description:
      "<p>Disassociates a target network from the specified Client VPN endpoint. When you disassociate the last target network from a Client VPN, the following happens:</p> <ul> <li> <p>The route that was automatically added for the VPC is deleted</p> </li> <li> <p>All active client connections are terminated</p> </li> <li> <p>New client connections are disallowed</p> </li> <li> <p>The Client VPN endpoint's status changes to <code>pending-associate</code> </p> </li> </ul>",
    successDescription: 'Success',
  })
  .input(
    type({
      ClientVpnEndpointId: type('string'),
      AssociationId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DisassociateClientVpnTargetNetwork'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisassociateClientVpnTargetNetwork = os
  .route({
    method: 'POST',
    path: '/#Action=DisassociateClientVpnTargetNetwork',
    description:
      "<p>Disassociates a target network from the specified Client VPN endpoint. When you disassociate the last target network from a Client VPN, the following happens:</p> <ul> <li> <p>The route that was automatically added for the VPC is deleted</p> </li> <li> <p>All active client connections are terminated</p> </li> <li> <p>New client connections are disallowed</p> </li> <li> <p>The Client VPN endpoint's status changes to <code>pending-associate</code> </p> </li> </ul>",
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'DisassociateClientVpnTargetNetwork'"), Version: type("'2016-11-15'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
