import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const getActionCreateEndpointAccess = os
  .route({
    method: 'GET',
    path: '/#Action=CreateEndpointAccess',
    description: 'Creates a Redshift-managed VPC endpoint.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClusterIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      ResourceOwner: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      EndpointName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      SubnetGroupName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      VpcSecurityGroupIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      Action: v.literal('CreateEndpointAccess'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateEndpointAccess = os
  .route({
    method: 'POST',
    path: '/#Action=CreateEndpointAccess',
    description: 'Creates a Redshift-managed VPC endpoint.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('CreateEndpointAccess'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
