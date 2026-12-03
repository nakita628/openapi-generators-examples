import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionRotateEncryptionKey = os
  .route({
    method: 'GET',
    path: '/#Action=RotateEncryptionKey',
    description: 'Rotates the encryption keys for a cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClusterIdentifier: z.string().max(2147483647),
      Action: z.literal('RotateEncryptionKey'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRotateEncryptionKey = os
  .route({
    method: 'POST',
    path: '/#Action=RotateEncryptionKey',
    description: 'Rotates the encryption keys for a cluster.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('RotateEncryptionKey'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
