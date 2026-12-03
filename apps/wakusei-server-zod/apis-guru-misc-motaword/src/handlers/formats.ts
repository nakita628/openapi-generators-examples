import { os } from '@orpc/server'
import * as z from 'zod'

export const getFormats = os
  .route({
    method: 'GET',
    path: '/formats',
    tags: ['Static'],
    summary: 'List of supported file formats',
    description: 'Get a list of supported formats for documents, style guides and extensions.\n',
    successDescription: 'A list of supported formats',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
