import { os } from '@orpc/server'
import * as z from 'zod'

export const getDigestAuthQopUserPasswd = os
  .route({
    method: 'GET',
    path: '/digest-auth/{qop}/{user}/{passwd}',
    tags: ['Auth'],
    summary: 'Prompts the user for authorization using Digest Auth.',
    successDescription: 'Sucessful authentication.',
  })
  .input(z.object({ qop: z.string(), user: z.string(), passwd: z.string() }))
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
    z.object({
      qop: z.string(),
      user: z.string(),
      passwd: z.string(),
      algorithm: z.string().default('MD5'),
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
    z.object({
      qop: z.string(),
      user: z.string(),
      passwd: z.string(),
      algorithm: z.string().default('MD5'),
      stale_after: z.string().default('never'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
