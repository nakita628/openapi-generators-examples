import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteEndpointAccess = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteEndpointAccess',
    description: 'Deletes a Redshift-managed VPC endpoint.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      EndpointName: z.string().max(2147483647),
      Action: z.literal('DeleteEndpointAccess'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteEndpointAccess = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteEndpointAccess',
    description: 'Deletes a Redshift-managed VPC endpoint.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteEndpointAccess'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
