import { os } from '@orpc/server'
import * as z from 'zod'

export const postPhoneEnrich = os
  .route({
    method: 'POST',
    path: '/phone/enrich',
    summary: 'Search',
    description:
      '###### *Click on the grey search box above, to view sample request/response objects for Phone Enrichment Search*\n\nPerform a search:\n\n1. Add your key and key secret to the request headers.\n    + galaxy-ap-name: [Key]\n    + galaxy-ap-password: [Secret]\n    + galaxy-search-type: DevAPICallerID\n\n2.  Add search criteria to your request.\n    ~~~html\n            {\n                "Phone":"(123) 456-7890"\n            }\n    ~~~\n\n3.  Submit your search\n\nThe JSON request should have a phone number.\n\n+ <code>Phone</code> = null (optional, string) ... Phone number (formats: ###-###-####, (###) ###-####).',
  })
  .input(z.object({ Phone: z.string().exactOptional() }).meta({ examples: [{ Phone: '' }] }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
