import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionAuthorizeEndpointAccess = os
  .route({
    method: 'GET',
    path: '/#Action=AuthorizeEndpointAccess',
    description: 'Grants access to a cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClusterIdentifier: z.string().max(2147483647).exactOptional(),
      Account: z.string().max(2147483647),
      VpcIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('AuthorizeEndpointAccess'),
      Version: z.literal('2012-12-01'),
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
    z.object({ Action: z.literal('AuthorizeEndpointAccess'), Version: z.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
