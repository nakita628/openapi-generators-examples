import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionCreateEndpointAccess = os
  .route({
    method: 'GET',
    path: '/#Action=CreateEndpointAccess',
    description: 'Creates a Redshift-managed VPC endpoint.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClusterIdentifier: z.string().max(2147483647).exactOptional(),
      ResourceOwner: z.string().max(2147483647).exactOptional(),
      EndpointName: z.string().max(2147483647),
      SubnetGroupName: z.string().max(2147483647),
      VpcSecurityGroupIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('CreateEndpointAccess'),
      Version: z.literal('2012-12-01'),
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
  .input(z.object({ Action: z.literal('CreateEndpointAccess'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
