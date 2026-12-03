import { os } from '@orpc/server'
import * as v from 'valibot'

export const postAddressAutocomplete = os
  .route({
    method: 'POST',
    path: '/address/autocomplete',
    summary: 'Search',
    description:
      '###### *Click on the grey search box above, to view sample request/response objects for Address Autocomplete Search*\n\nPerform a search:\n\n1. Add your key and key secret to the request headers.\n    + galaxy-ap-name: [Key]\n    + galaxy-ap-password: [Secret]\n    + galaxy-search-type: DevAPIAddressAutoComplete\n\n2.  Add search criteria to your request.\n    ~~~html\n            {\n                "Input":"1821 Q"\n            }\n    ~~~\n\n3.  Submit your search\n\nThe JSON request should have parts of the address.\n\n+ <code>Input</code> = null (optional, string) ... address.',
  })
  .input(
    v.pipe(
      v.partial(v.object({ Input: v.string() })),
      v.metadata({ examples: [{ Input: '1821 Q' }] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
