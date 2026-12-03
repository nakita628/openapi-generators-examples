import { os } from '@orpc/server'

export const getOpenSearchDescription = os
  .route({
    method: 'GET',
    path: '/OpenSearchDescription',
    tags: ['SwaggerDocs'],
    summary: "Describes the web interface of NSIDC's data search engine",
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
