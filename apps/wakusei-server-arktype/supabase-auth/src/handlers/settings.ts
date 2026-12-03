import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSettings = os
  .route({
    method: 'GET',
    path: '/settings',
    tags: ['general'],
    summary: 'Retrieve some of the public settings of the server.',
    description:
      'Use this endpoint to configure parts of any authentication UIs depending on the configured settings.\n',
    successDescription: 'Currently applicable settings of the server.\n',
  })
  .output(
    type({
      'disable_signup?': type('boolean').describe(
        'Whether new accounts can be created. (Valid for all providers.)',
      ),
      'mailer_autoconfirm?': type('boolean').describe(
        'Whether new email addresses need to be confirmed before sign-in is possible.',
      ),
      'phone_autoconfirm?': type('boolean').describe(
        'Whether new phone numbers need to be confirmed before sign-in is possible.',
      ),
      'sms_provider?': type('string').describe(
        'Which SMS provider is being used to send messages to phone numbers.',
      ),
      'saml_enabled?': type('boolean').describe(
        'Whether SAML is enabled on this API server. Defaults to false.',
      ),
      'external?': type({})
        .narrow((data) =>
          Object.entries(data).every(
            ([key, value]) =>
              !new RegExp('[a-zA-Z0-9]+').test(key) || type('boolean').allows(value),
          ),
        )
        .describe('Which external identity providers are enabled.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
