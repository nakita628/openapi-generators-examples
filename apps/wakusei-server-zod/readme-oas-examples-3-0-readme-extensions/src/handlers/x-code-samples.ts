import { os } from '@orpc/server'
import { TagSchema } from '../components'

export const getXCodeSamples = os
  .route({
    method: 'GET',
    path: '/x-code-samples',
    tags: ['Custom code samples'],
    summary: 'Custom code samples with the "x-code-samples" extension',
    description:
      'This is a demonstration of our handling of our `x-code-samples` extension.\n\n> If this is present alongside `x-readme.code-samples` then the `x-readme.code-samples` extension will take precedence over this extension.\n\nhttps://docs.readme.com/docs/openapi-extensions#custom-code-samples',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postXCodeSamples = os
  .route({
    method: 'POST',
    path: '/x-code-samples',
    tags: ['Custom code samples'],
    summary: 'Custom code samples with the "x-readme.code-samples" extension',
    description:
      'This is a demonstration of our handling of our `x-readme.code-samples` extension.\n\nhttps://docs.readme.com/docs/openapi-extensions#custom-code-samples',
  })
  .input(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
