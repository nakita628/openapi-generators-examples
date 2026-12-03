import { os } from '@orpc/server'
import { type } from 'arktype'
import { UsAutocompletionsSchema } from '../components'

export const postUsAutocompletions = os
  .route({
    method: 'POST',
    path: '/us_autocompletions',
    tags: ['US Autocompletions'],
    summary: 'Autocomplete',
    description:
      "Given an address prefix consisting of a partial primary line, as well as optional input of city, state, and zip code, this functionality returns up to 10 full US address suggestions. Not all of them will turn out to be valid addresses; they'll need to be [verified](#operation/verification_us).",
    successDescription: 'Returns a US autocompletion object.',
  })
  .input(
    type({
      'case?': type("'upper' | 'proper'"),
      'valid_addresses?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true | false'),
      address_prefix: type('string').describe(
        'Only accepts numbers and street names in an alphanumeric format.\n',
      ),
      'city?': type('string').describe(
        'An optional city input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
      ),
      'state?': type('string').describe(
        'An optional state input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
      ),
      'zip_code?': type('string').describe(
        'An optional ZIP Code input used to filter suggestions. Matches partial entries.\n',
      ),
      'geo_ip_sort?': type('boolean').describe(
        'If `true`, sort suggestions by proximity to the IP set in the `X-Forwarded-For` header.\n',
      ),
    }),
  )
  .output(UsAutocompletionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
