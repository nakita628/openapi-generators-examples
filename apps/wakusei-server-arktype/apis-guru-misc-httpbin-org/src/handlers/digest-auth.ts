import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDigestAuthQopUserPasswd = os
  .route({
    method: 'GET',
    path: '/digest-auth/{qop}/{user}/{passwd}',
    tags: ['Auth'],
    summary: 'Prompts the user for authorization using Digest Auth.',
    successDescription: 'Sucessful authentication.',
  })
  .input(type({ qop: type('string'), user: type('string'), passwd: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDigestAuthQopUserPasswdAlgorithm = os
  .route({
    method: 'GET',
    path: '/digest-auth/{qop}/{user}/{passwd}/{algorithm}',
    tags: ['Auth'],
    summary: 'Prompts the user for authorization using Digest Auth + Algorithm.',
    successDescription: 'Sucessful authentication.',
  })
  .input(
    type({
      qop: type('string'),
      user: type('string'),
      passwd: type('string'),
      algorithm: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDigestAuthQopUserPasswdAlgorithmStaleAfter = os
  .route({
    method: 'GET',
    path: '/digest-auth/{qop}/{user}/{passwd}/{algorithm}/{stale_after}',
    tags: ['Auth'],
    summary: 'Prompts the user for authorization using Digest Auth + Algorithm.',
    description: 'allow settings the stale_after argument.\n',
    successDescription: 'Sucessful authentication.',
  })
  .input(
    type({
      qop: type('string'),
      user: type('string'),
      passwd: type('string'),
      algorithm: type('string'),
      stale_after: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
