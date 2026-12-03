import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'ff?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
      ),
      'lang?': type('string'),
      email: type('string'),
      'firstName?': type('string'),
      'languageCode?': type('string').describe(
        'The code of the preferred language for the primary profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
      ),
      'lastName?': type('string'),
      'marketing?': type('boolean').describe(
        'Whether to receive marketing material or not. Default to true.',
      ),
      password: type('string'),
      'pin?': type('string').describe('The primary account pin.'),
      'segments?': type('string[]').describe('The segments to apply to the primary profile.'),
    }),
  )
  .output(type(AccessTokenSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
