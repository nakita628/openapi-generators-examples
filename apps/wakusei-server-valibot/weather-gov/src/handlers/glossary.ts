import { os } from '@orpc/server'

export const getGlossary = os
  .route({
    method: 'GET',
    path: '/glossary',
    description: 'Returns glossary terms',
    successDescription: 'A set of glossary terms',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
