import { os } from '@orpc/server'
import { PetSchema } from '../components'

export const postXExplorerEnabled = os
  .route({
    method: 'POST',
    path: '/x-explorer-enabled',
    tags: ['Toggling interactivity'],
    summary: 'Disable interactivity with the "x-readme.explorer-enabled" extension',
    description:
      'When `x-readme.explorer-enabled` is present on an operation and set to `false`, the reference guide will be non-interactive and though your users will still be able to fill out a form and receive an auto-generated code sample to use, they will not be able to make requests to your API with our "Try It" button.\n\nhttps://docs.readme.com/docs/openapi-extensions#disable-the-api-explorer',
  })
  .input(PetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchXExplorerEnabled = os
  .route({
    method: 'PATCH',
    path: '/x-explorer-enabled',
    tags: ['Toggling interactivity'],
    summary: 'Disable interactivity with the "x-explorer-enabled" extension',
    description:
      'When `x-explorer-enabled` is present on an operation and set to `false`, the reference guide will be non-interactive and though your users will still be able to fill out a form and receive an auto-generated code sample to use, they will not be able to make requests to your API with our "Try It" button.\n\nIn this case we have statically defined an `x-api-key` header with the value of `static-value`.\n\n> If this is present alongside `x-readme.explorer-enabled` then the `x-readme.explorer-enabled` extension will take precedence over this extension.\n\nhttps://docs.readme.com/docs/openapi-extensions#disable-the-api-explorer',
  })
  .input(PetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
