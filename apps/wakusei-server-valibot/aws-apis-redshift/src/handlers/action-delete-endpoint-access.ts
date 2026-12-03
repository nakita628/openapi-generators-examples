import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteEndpointAccess = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteEndpointAccess',
    description: 'Deletes a Redshift-managed VPC endpoint.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      EndpointName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Action: v.literal('DeleteEndpointAccess'),
      Version: v.literal('2012-12-01'),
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
  .input(v.object({ Action: v.literal('DeleteEndpointAccess'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
