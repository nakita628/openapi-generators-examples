import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteKeyPair = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteKeyPair',
    description: 'Deletes the specified key pair, by removing the public key from Amazon EC2.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      KeyName: z.string().exactOptional(),
      KeyPairId: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteKeyPair'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteKeyPair = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteKeyPair',
    description: 'Deletes the specified key pair, by removing the public key from Amazon EC2.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteKeyPair'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
