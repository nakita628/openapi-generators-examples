import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionTerminateClientVpnConnections = os
  .route({
    method: 'GET',
    path: '/#Action=TerminateClientVpnConnections',
    description:
      'Terminates active Client VPN endpoint connections. This action can be used to terminate a specific client connection, or up to five connections established by a specific user.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClientVpnEndpointId: v.string(),
      ConnectionId: v.optional(v.string()),
      Username: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('TerminateClientVpnConnections'),
      Version: v.literal('2016-11-15'),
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
    v.object({
      Action: v.literal('TerminateClientVpnConnections'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
