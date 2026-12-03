import { os } from '@orpc/server'
import * as v from 'valibot'
import { AccessTokenSchema } from '../components'

export const postRegister = os
  .route({
    method: 'POST',
    path: '/register',
    tags: ['registration'],
    description:
      'Register a new user, creating them an account.\n\nRegistration, when successful, will return an array of access tokens so the user is\nimmediately signed in.\n\nIt returns Catalog and Commerce scoped tokens for both Account and Profile.\nThe Commerce ones are intended to allow the purchase of a subscription plan\nin the step after registration, without the user being prompted to enter\ntheir username and password again.\n\nAn email will also be sent with a link they need to click to confirm their\nemail address. This confirmation is done via the /verify-email endpoint.\n',
  })
  .input(
    v.object({
      ff: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        ),
      ),
      lang: v.optional(v.string()),
      email: v.string(),
      firstName: v.optional(v.string()),
      languageCode: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The code of the preferred language for the primary profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
          ),
        ),
      ),
      lastName: v.optional(v.string()),
      marketing: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to receive marketing material or not. Default to true.'),
        ),
      ),
      password: v.string(),
      pin: v.optional(v.pipe(v.string(), v.description('The primary account pin.'))),
      segments: v.optional(
        v.pipe(v.array(v.string()), v.description('The segments to apply to the primary profile.')),
      ),
    }),
  )
  .output(v.array(AccessTokenSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
