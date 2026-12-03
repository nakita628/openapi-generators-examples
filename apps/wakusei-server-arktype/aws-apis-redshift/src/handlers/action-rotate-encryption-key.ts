import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionRotateEncryptionKey = os
  .route({
    method: 'GET',
    path: '/#Action=RotateEncryptionKey',
    description: 'Rotates the encryption keys for a cluster.',
    successDescription: 'Success',
  })
  .input(
    type({
      ClusterIdentifier: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'RotateEncryptionKey'"),
      Version: type("'2012-12-01'"),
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
  .input(type({ Action: type("'RotateEncryptionKey'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
