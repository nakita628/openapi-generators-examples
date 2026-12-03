import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDigestAuthQopUserPasswd = os
  .route({
    method: 'GET',
    path: '/digest-auth/{qop}/{user}/{passwd}',
    tags: ['Auth'],
    summary: 'Prompts the user for authorization using Digest Auth.',
    successDescription: 'Sucessful authentication.',
  })
  .input(v.object({ qop: v.string(), user: v.string(), passwd: v.string() }))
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
    v.object({
      qop: v.string(),
      user: v.string(),
      passwd: v.string(),
      algorithm: v.optional(v.string(), 'MD5'),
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
    v.object({
      qop: v.string(),
      user: v.string(),
      passwd: v.string(),
      algorithm: v.optional(v.string(), 'MD5'),
      stale_after: v.optional(v.string(), 'never'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
