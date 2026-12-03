import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const getActionAuthorizeEndpointAccess = os
  .route({
    method: 'GET',
    path: '/#Action=AuthorizeEndpointAccess',
    description: 'Grants access to a cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClusterIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      Account: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      VpcIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      Action: v.literal('AuthorizeEndpointAccess'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAuthorizeEndpointAccess = os
  .route({
    method: 'POST',
    path: '/#Action=AuthorizeEndpointAccess',
    description: 'Grants access to a cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('AuthorizeEndpointAccess'), Version: v.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
