import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionRotateEncryptionKey = os
  .route({
    method: 'GET',
    path: '/#Action=RotateEncryptionKey',
    description: 'Rotates the encryption keys for a cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Action: v.literal('RotateEncryptionKey'),
      Version: v.literal('2012-12-01'),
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
  .input(v.object({ Action: v.literal('RotateEncryptionKey'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
