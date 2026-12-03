import { os } from '@orpc/server'

export const postImport = os
  .route({
    method: 'POST',
    path: '/import',
    tags: ['mock'],
    summary: 'Import a snapshot',
    description: 'Import a repository snapshot previsouly exported into Microcks',
    successStatus: 201,
    successDescription: 'Snasphot has been correctly imported',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
