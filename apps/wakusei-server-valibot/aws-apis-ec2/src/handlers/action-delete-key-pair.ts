import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteKeyPair = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteKeyPair',
    description: 'Deletes the specified key pair, by removing the public key from Amazon EC2.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      KeyName: v.optional(v.string()),
      KeyPairId: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DeleteKeyPair'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('DeleteKeyPair'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
