import { os } from '@orpc/server'
import { CreateImportURLRequestSchema, CreateImportURLResponseSchema } from '../components'

export const postImportUrls = os
  .route({
    method: 'POST',
    path: '/import_urls',
    tags: ['Imports'],
    summary: 'Create import URL',
    description: 'Creates a new import URL',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(CreateImportURLRequestSchema)
  .output(CreateImportURLResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
