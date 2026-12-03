import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSuggest = os
  .route({
    method: 'GET',
    path: '/suggest',
    tags: ['SwaggerDocs'],
    summary: 'Suggest search terms based on a partial query',
    description:
      'In NSIDC Search and the Arctic Data Explorer, this endpoint is queried whenever the user types into the search terms box, and the returned suggestions are displayed in a dropdown beneath the search terms box. The q parameter and returned JSON follow the specifications of the OpenSearch Suggestions 1.0 extension.',
  })
  .input(v.object({ q: v.string(), source: v.optional(v.picklist(['NSIDC', 'ADE']), 'NSIDC') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
