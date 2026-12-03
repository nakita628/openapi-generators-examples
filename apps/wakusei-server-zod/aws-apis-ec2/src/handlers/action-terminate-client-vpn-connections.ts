import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionTerminateClientVpnConnections = os
  .route({
    method: 'GET',
    path: '/#Action=TerminateClientVpnConnections',
    description:
      'Terminates active Client VPN endpoint connections. This action can be used to terminate a specific client connection, or up to five connections established by a specific user.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClientVpnEndpointId: z.string(),
      ConnectionId: z.string().exactOptional(),
      Username: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('TerminateClientVpnConnections'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionTerminateClientVpnConnections = os
  .route({
    method: 'POST',
    path: '/#Action=TerminateClientVpnConnections',
    description:
      'Terminates active Client VPN endpoint connections. This action can be used to terminate a specific client connection, or up to five connections established by a specific user.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('TerminateClientVpnConnections'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
