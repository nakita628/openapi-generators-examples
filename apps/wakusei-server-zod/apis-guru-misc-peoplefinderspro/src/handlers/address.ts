import { os } from '@orpc/server'
import * as z from 'zod'

export const postAddressAutocomplete = os
  .route({
    method: 'POST',
    path: '/address/autocomplete',
    summary: 'Search',
    description:
      '###### *Click on the grey search box above, to view sample request/response objects for Address Autocomplete Search*\n\nPerform a search:\n\n1. Add your key and key secret to the request headers.\n    + galaxy-ap-name: [Key]\n    + galaxy-ap-password: [Secret]\n    + galaxy-search-type: DevAPIAddressAutoComplete\n\n2.  Add search criteria to your request.\n    ~~~html\n            {\n                "Input":"1821 Q"\n            }\n    ~~~\n\n3.  Submit your search\n\nThe JSON request should have parts of the address.\n\n+ <code>Input</code> = null (optional, string) ... address.',
  })
  .input(z.object({ Input: z.string().exactOptional() }).meta({ examples: [{ Input: '1821 Q' }] }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
