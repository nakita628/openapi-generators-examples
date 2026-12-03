import { os } from '@orpc/server'

export const postRequestBodyMultiMediaTypes = os
  .route({
    method: 'POST',
    path: '/requestBody-multi-media-types',
    tags: ['Multiple media types'],
    summary: 'Within `examples`',
    description:
      'This operation has a `requestBody` containing multiple media types with each containing a separately maintained example within `examples` at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
