import { os } from '@orpc/server'
import { type } from 'arktype'

export const getFormats = os
  .route({
    method: 'GET',
    path: '/formats',
    tags: ['Static'],
    summary: 'List of supported file formats',
    description: 'Get a list of supported formats for documents, style guides and extensions.\n',
    successDescription: 'A list of supported formats',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
