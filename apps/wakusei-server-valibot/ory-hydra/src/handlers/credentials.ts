import { os } from '@orpc/server'
import {
  CreateVerifiableCredentialRequestBodySchema,
  VerifiableCredentialResponseSchema,
} from '../components'

export const postCredentials = os
  .route({
    method: 'POST',
    path: '/credentials',
    tags: ['oidc'],
    summary: 'Issues a Verifiable Credential',
    description:
      'This endpoint creates a verifiable credential that attests that the user\nauthenticated with the provided access token owns a certain public/private key\npair.\n\nMore information can be found at\nhttps://openid.net/specs/openid-connect-userinfo-vc-1_0.html.',
    successDescription: 'verifiableCredentialResponse',
  })
  .input(CreateVerifiableCredentialRequestBodySchema)
  .output(VerifiableCredentialResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
