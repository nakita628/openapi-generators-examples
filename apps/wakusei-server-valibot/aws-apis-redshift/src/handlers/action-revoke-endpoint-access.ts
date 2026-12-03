import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const getActionRevokeEndpointAccess = os
  .route({
    method: 'GET',
    path: '/#Action=RevokeEndpointAccess',
    description: 'Revokes access to a cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClusterIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      Account: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      VpcIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      Force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('RevokeEndpointAccess'),
      Version: v.literal('2012-12-01'),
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
  .input(v.object({ Action: v.literal('RevokeEndpointAccess'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
