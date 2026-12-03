import { os } from '@orpc/server'
import { RemoveBgJsonResponseSchema, RemoveBgJsonSchema } from '../components'

export const postRemovebg = os
  .route({
    method: 'POST',
    path: '/removebg',
    tags: ['Background Removal'],
    summary: 'Remove the background of an image',
    description:
      'Removes the background of a JPG/PNG image.\n\n* File size: up to 12 MB\n* Image source: File upload (binary or as base64 encoded string) or download from URL\n* Image Content: Any photo with a foreground [(e.g. people, products, animals, cars, etc.)](/supported-images)\n* Output resolutions available: Preview (up to 0.25 megapixels), Full (up to 25 megapixels)\n\nRequires either an API Key to be provided in the `X-API-Key` request header or an OAuth 2.0 access token to be provided in the `Authorization` request header.\n',
    successDescription: 'Image background removed',
  })
  .input(RemoveBgJsonSchema)
  .output(RemoveBgJsonResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
