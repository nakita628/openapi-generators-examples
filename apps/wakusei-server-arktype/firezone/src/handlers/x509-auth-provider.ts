import { os } from '@orpc/server'
import { X509AuthProviderResponseSchema } from '../components'

export const getX509AuthProvider = os
  .route({
    method: 'GET',
    path: '/x509_auth_provider',
    tags: ['X.509 Auth Providers'],
    summary: 'Show X.509 Auth Provider',
    successDescription: 'X.509 Auth Provider Response',
  })
  .output(X509AuthProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
