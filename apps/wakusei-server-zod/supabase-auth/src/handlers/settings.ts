import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      disable_signup: z
        .boolean()
        .meta({
          description: 'Whether new accounts can be created. (Valid for all providers.)',
          examples: [false],
        })
        .exactOptional(),
      mailer_autoconfirm: z
        .boolean()
        .meta({
          description:
            'Whether new email addresses need to be confirmed before sign-in is possible.',
          examples: [false],
        })
        .exactOptional(),
      phone_autoconfirm: z
        .boolean()
        .meta({
          description: 'Whether new phone numbers need to be confirmed before sign-in is possible.',
          examples: [false],
        })
        .exactOptional(),
      sms_provider: z
        .string()
        .meta({
          description: 'Which SMS provider is being used to send messages to phone numbers.',
          examples: ['twilio'],
        })
        .exactOptional(),
      saml_enabled: z
        .boolean()
        .meta({
          description: 'Whether SAML is enabled on this API server. Defaults to false.',
          examples: [true],
        })
        .exactOptional(),
      external: z
        .looseObject({})
        .refine((val) =>
          Object.entries(val).every(
            ([key, value]) =>
              !new RegExp('[a-zA-Z0-9]+').test(key) || z.boolean().safeParse(value).success,
          ),
        )
        .meta({
          description: 'Which external identity providers are enabled.',
          examples: [{ github: true, apple: true, email: true, phone: true }],
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
