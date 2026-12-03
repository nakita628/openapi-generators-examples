import { os } from '@orpc/server'
import { UserSchema } from '../components'

export const postRequestBody = os
  .route({
    method: 'POST',
    path: '/requestBody',
    tags: ['Multiple examples'],
    summary: 'Within `examples` (body)',
    description:
      'This operation has a `requestBody` with separately maintained examples within `examples` at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
  })
  .input(UserSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRequestBody = os
  .route({
    method: 'PUT',
    path: '/requestBody',
    tags: ['Single example'],
    summary: '`$ref` within `example`',
    description:
      'This operation has a `requestBody` with separately maintained example within a `$ref` in a simple `example` object at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
  })
  .input(UserSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRequestBody = os
  .route({
    method: 'PATCH',
    path: '/requestBody',
    tags: ['Single example'],
    summary: 'Within `example`',
    description:
      'This operation has a `requestBody` with separately maintained example within a simple `example` object at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
  })
  .input(UserSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
