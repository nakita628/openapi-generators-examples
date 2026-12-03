import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      case: z.enum(['upper', 'proper']).default('upper').exactOptional(),
      valid_addresses: z
        .stringbool()
        .pipe(z.union([z.literal(true), z.literal(false)]))
        .default(false)
        .exactOptional(),
      address_prefix: z
        .string()
        .meta({
          description: 'Only accepts numbers and street names in an alphanumeric format.\n',
        }),
      city: z
        .string()
        .meta({
          description:
            'An optional city input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
        })
        .exactOptional(),
      state: z
        .string()
        .meta({
          description:
            'An optional state input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
        })
        .exactOptional(),
      zip_code: z
        .string()
        .meta({
          description:
            'An optional ZIP Code input used to filter suggestions. Matches partial entries.\n',
        })
        .exactOptional(),
      geo_ip_sort: z
        .boolean()
        .meta({
          description:
            'If `true`, sort suggestions by proximity to the IP set in the `X-Forwarded-For` header.\n',
        })
        .exactOptional(),
    }),
  )
  .output(UsAutocompletionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
