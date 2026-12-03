import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.partial(
      v.object({
        disable_signup: v.pipe(
          v.boolean(),
          v.description('Whether new accounts can be created. (Valid for all providers.)'),
          v.metadata({ examples: [false] }),
        ),
        mailer_autoconfirm: v.pipe(
          v.boolean(),
          v.description(
            'Whether new email addresses need to be confirmed before sign-in is possible.',
          ),
          v.metadata({ examples: [false] }),
        ),
        phone_autoconfirm: v.pipe(
          v.boolean(),
          v.description(
            'Whether new phone numbers need to be confirmed before sign-in is possible.',
          ),
          v.metadata({ examples: [false] }),
        ),
        sms_provider: v.pipe(
          v.string(),
          v.description('Which SMS provider is being used to send messages to phone numbers.'),
          v.metadata({ examples: ['twilio'] }),
        ),
        saml_enabled: v.pipe(
          v.boolean(),
          v.description('Whether SAML is enabled on this API server. Defaults to false.'),
          v.metadata({ examples: [true] }),
        ),
        external: v.pipe(
          v.pipe(
            v.record(v.string(), v.unknown()),
            v.check((input) =>
              Object.entries(input).every(
                ([key, value]) =>
                  !new RegExp('[a-zA-Z0-9]+').test(key) || v.safeParse(v.boolean(), value).success,
              ),
            ),
          ),
          v.description('Which external identity providers are enabled.'),
          v.metadata({ examples: [{ github: true, apple: true, email: true, phone: true }] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
