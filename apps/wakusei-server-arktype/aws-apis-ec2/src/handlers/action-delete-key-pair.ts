import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteKeyPair = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteKeyPair',
    description: 'Deletes the specified key pair, by removing the public key from Amazon EC2.',
    successDescription: 'Success',
  })
  .input(
    type({
      'KeyName?': type('string'),
      'KeyPairId?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DeleteKeyPair'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'DeleteKeyPair'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
