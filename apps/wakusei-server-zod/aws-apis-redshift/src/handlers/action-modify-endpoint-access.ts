import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionModifyEndpointAccess = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyEndpointAccess',
    description: 'Modifies a Redshift-managed VPC endpoint.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      EndpointName: z.string().max(2147483647),
      VpcSecurityGroupIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('ModifyEndpointAccess'),
      Version: z.literal('2012-12-01'),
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
  .input(z.object({ Action: z.literal('ModifyEndpointAccess'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
