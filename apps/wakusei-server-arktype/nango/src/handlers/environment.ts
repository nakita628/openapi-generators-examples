import { os } from '@orpc/server'
import { type } from 'arktype'

export const postEnvironmentWebhookSigningKeyRotate = os
  .route({
    method: 'POST',
    path: '/environment/webhook-signing-key/rotate',
    summary: 'Rotate the webhook signing key',
    description:
      'Replace the key Nango signs its webhooks with. The previous key stops being used within 5 minutes,\nso verify against both during that window.\n',
    successDescription: 'The new webhook signing key',
  })
  .input(
    type({
      'webhook_signing_key?': type('string.uuid')
        .and(
          /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$/,
        )
        .describe(
          'Optional UUID v4 signing key to import. If omitted, Nango generates a random key.',
        ),
      '+': 'reject',
    }),
  )
  .output(
    type({
      data: type({ webhook_signing_key: type('string').describe('The new webhook signing key') }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
