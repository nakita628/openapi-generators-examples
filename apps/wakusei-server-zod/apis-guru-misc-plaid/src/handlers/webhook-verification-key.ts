import { os } from '@orpc/server'
import {
  WebhookVerificationKeyGetRequestSchema,
  WebhookVerificationKeyGetResponseSchema,
} from '../components'

export const postWebhookVerificationKeyGet = os
  .route({
    method: 'POST',
    path: '/webhook_verification_key/get',
    tags: ['plaid'],
    summary: 'Get webhook verification key',
    description:
      'Plaid signs all outgoing webhooks and provides JSON Web Tokens (JWTs) so that you can verify the authenticity of any incoming webhooks to your application. A message signature is included in the `Plaid-Verification` header.\n\nThe `/webhook_verification_key/get` endpoint provides a JSON Web Key (JWK) that can be used to verify a JWT.',
  })
  .input(WebhookVerificationKeyGetRequestSchema)
  .output(WebhookVerificationKeyGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
