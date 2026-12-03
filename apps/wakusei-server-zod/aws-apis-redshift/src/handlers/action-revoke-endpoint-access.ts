import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionRevokeEndpointAccess = os
  .route({
    method: 'GET',
    path: '/#Action=RevokeEndpointAccess',
    description: 'Revokes access to a cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClusterIdentifier: z.string().max(2147483647).exactOptional(),
      Account: z.string().max(2147483647).exactOptional(),
      VpcIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      Force: z.stringbool().exactOptional(),
      Action: z.literal('RevokeEndpointAccess'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRevokeEndpointAccess = os
  .route({
    method: 'POST',
    path: '/#Action=RevokeEndpointAccess',
    description: 'Revokes access to a cluster.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('RevokeEndpointAccess'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
