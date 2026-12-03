import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const getActionModifyEndpointAccess = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyEndpointAccess',
    description: 'Modifies a Redshift-managed VPC endpoint.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      EndpointName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      VpcSecurityGroupIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      Action: v.literal('ModifyEndpointAccess'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyEndpointAccess = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyEndpointAccess',
    description: 'Modifies a Redshift-managed VPC endpoint.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ModifyEndpointAccess'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
