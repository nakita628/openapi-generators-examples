import { os } from '@orpc/server'
import * as v from 'valibot'

export const postEmailEnrich = os
  .route({
    method: 'POST',
    path: '/email/enrich',
    summary: 'Search',
    description:
      '###### *Click on the grey search box above, to view sample request/response objects for Email Enrichment Search*\n\nPerform a search:\n\n1. Add your Access Profile username and password to the request headers.\n    + galaxy-ap-name: [Key]\n    + galaxy-ap-password: [Secret]\n    + galaxy-search-type: DevAPIEmailID\n\n2.  Add search criteria to your request.\n    ~~~html\n            {\n                "Email":"johnsmith@somedomain"\n            }\n    ~~~\n\n3.  Submit your search\n\nThe JSON request should have an email.\n\n+ <code>Email</code> = null (optional, string) ... E-mail address.',
  })
  .input(
    v.pipe(v.partial(v.object({ Email: v.string() })), v.metadata({ examples: [{ Email: '' }] })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
