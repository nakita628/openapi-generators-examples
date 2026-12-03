import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ff: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        )
        .exactOptional(),
      lang: z.string().exactOptional(),
      email: z.string(),
      firstName: z.string().exactOptional(),
      languageCode: z
        .string()
        .meta({
          description:
            'The code of the preferred language for the primary profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
        })
        .exactOptional(),
      lastName: z.string().exactOptional(),
      marketing: z
        .boolean()
        .default(true)
        .meta({ description: 'Whether to receive marketing material or not. Default to true.' })
        .exactOptional(),
      password: z.string(),
      pin: z.string().meta({ description: 'The primary account pin.' }).exactOptional(),
      segments: z
        .array(z.string())
        .meta({ description: 'The segments to apply to the primary profile.' })
        .exactOptional(),
    }),
  )
  .output(z.array(AccessTokenSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
