import { os } from '@orpc/server'
import * as z from 'zod'

export const getSuggest = os
  .route({
    method: 'GET',
    path: '/suggest',
    tags: ['SwaggerDocs'],
    summary: 'Suggest search terms based on a partial query',
    description:
      'In NSIDC Search and the Arctic Data Explorer, this endpoint is queried whenever the user types into the search terms box, and the returned suggestions are displayed in a dropdown beneath the search terms box. The q parameter and returned JSON follow the specifications of the OpenSearch Suggestions 1.0 extension.',
  })
  .input(z.object({ q: z.string(), source: z.enum(['NSIDC', 'ADE']).default('NSIDC') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
