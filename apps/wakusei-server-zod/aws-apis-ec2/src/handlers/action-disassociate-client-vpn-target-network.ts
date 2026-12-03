import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDisassociateClientVpnTargetNetwork = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateClientVpnTargetNetwork',
    description:
      "<p>Disassociates a target network from the specified Client VPN endpoint. When you disassociate the last target network from a Client VPN, the following happens:</p> <ul> <li> <p>The route that was automatically added for the VPC is deleted</p> </li> <li> <p>All active client connections are terminated</p> </li> <li> <p>New client connections are disallowed</p> </li> <li> <p>The Client VPN endpoint's status changes to <code>pending-associate</code> </p> </li> </ul>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClientVpnEndpointId: z.string(),
      AssociationId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DisassociateClientVpnTargetNetwork'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('DisassociateClientVpnTargetNetwork'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
