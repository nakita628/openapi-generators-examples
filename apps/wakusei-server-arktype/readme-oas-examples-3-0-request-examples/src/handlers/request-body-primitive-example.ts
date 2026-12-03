import { os } from '@orpc/server'
import { type } from 'arktype'
import { PetSchema, PetsSchema } from '../components'

export const postRequestBodyPrimitiveExample = os
  .route({
    method: 'POST',
    path: '/requestBody-primitive-example',
    tags: ['Single example'],
    summary: 'Primitive `example`',
    description:
      'This operation has a `requestBody` with separately maintained **primitive** example within a simple `example` object at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
  })
  .input(type('string'))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRequestBodyPrimitiveExample = os
  .route({
    method: 'PUT',
    path: '/requestBody-primitive-example',
    tags: ['Multiple examples'],
    summary: 'Stringified JSON arrays in an `examples` value',
    description:
      'This operation has a `requestBody` with separately maintained example within `examples` at the Media Type Object level containing a stringified JSON array.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
  })
  .input(PetsSchema)
  .output(PetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRequestBodyPrimitiveExample = os
  .route({
    method: 'PATCH',
    path: '/requestBody-primitive-example',
    tags: ['Multiple examples'],
    summary: 'Stringified JSON object in an `examples` value',
    description:
      'This operation has a `requestBody` with separately maintained example within `examples` at the Media Type Object level containing stringified JSON object.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
  })
  .input(PetSchema)
  .output(PetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
