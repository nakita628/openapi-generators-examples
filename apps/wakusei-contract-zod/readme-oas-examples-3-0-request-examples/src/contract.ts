import { oc } from '@orpc/contract'
import * as z from 'zod'
import { PetSchema, PetsSchema, TokenSchema, UserSchema } from './components'

export const contract = {
  getParameterExamplesParam1Param2: oc
    .route({
      method: 'GET',
      path: '/parameterExamples/{param1}/{param2}',
      tags: ['Multiple examples'],
      summary: 'Within `examples` (parameters)',
      description:
        'This operation has several parameters with examples alongside separately maintained example within `examples` at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
    })
    .input(z.object({ param1: z.string(), param2: z.string() }))
    .output(UserSchema),
  putParameterExamplesParam1Param2: oc
    .route({
      method: 'PUT',
      path: '/parameterExamples/{param1}/{param2}',
      tags: ['Single example'],
      summary: 'Within `example`',
      description:
        'This operation has a param example and `requestBody` with separately maintained example within a simple `example` object at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
    })
    .input(
      z.object({
        param1: z.string(),
        param2: z.string(),
        id: z.number().exactOptional(),
        email: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(UserSchema),
  patchParameterExamplesParam1Param2: oc
    .route({
      method: 'PATCH',
      path: '/parameterExamples/{param1}/{param2}',
      tags: ['Multiple examples'],
      summary: 'Within `examples` (mixed)',
      description:
        'This operation has parameter and body examples alongside separately maintained example within `examples` at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
    })
    .input(
      z.object({
        param1: z.string(),
        param2: z.string(),
        param3: z.string().exactOptional(),
        param4: z.string().exactOptional(),
        id: z.number().exactOptional(),
        email: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(UserSchema),
  postRequestBody: oc
    .route({
      method: 'POST',
      path: '/requestBody',
      tags: ['Multiple examples'],
      summary: 'Within `examples` (body)',
      description:
        'This operation has a `requestBody` with separately maintained examples within `examples` at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
    })
    .input(UserSchema)
    .output(UserSchema),
  putRequestBody: oc
    .route({
      method: 'PUT',
      path: '/requestBody',
      tags: ['Single example'],
      summary: '`$ref` within `example`',
      description:
        'This operation has a `requestBody` with separately maintained example within a `$ref` in a simple `example` object at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
    })
    .input(UserSchema)
    .output(UserSchema),
  patchRequestBody: oc
    .route({
      method: 'PATCH',
      path: '/requestBody',
      tags: ['Single example'],
      summary: 'Within `example`',
      description:
        'This operation has a `requestBody` with separately maintained example within a simple `example` object at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
    })
    .input(UserSchema)
    .output(UserSchema),
  postRequestBodyPrimitiveExample: oc
    .route({
      method: 'POST',
      path: '/requestBody-primitive-example',
      tags: ['Single example'],
      summary: 'Primitive `example`',
      description:
        'This operation has a `requestBody` with separately maintained **primitive** example within a simple `example` object at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
    })
    .input(z.string())
    .output(z.string()),
  putRequestBodyPrimitiveExample: oc
    .route({
      method: 'PUT',
      path: '/requestBody-primitive-example',
      tags: ['Multiple examples'],
      summary: 'Stringified JSON arrays in an `examples` value',
      description:
        'This operation has a `requestBody` with separately maintained example within `examples` at the Media Type Object level containing a stringified JSON array.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
    })
    .input(PetsSchema)
    .output(PetsSchema),
  patchRequestBodyPrimitiveExample: oc
    .route({
      method: 'PATCH',
      path: '/requestBody-primitive-example',
      tags: ['Multiple examples'],
      summary: 'Stringified JSON object in an `examples` value',
      description:
        'This operation has a `requestBody` with separately maintained example within `examples` at the Media Type Object level containing stringified JSON object.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
    })
    .input(PetSchema)
    .output(PetSchema),
  postRequestBodyMultiMediaTypes: oc.route({
    method: 'POST',
    path: '/requestBody-multi-media-types',
    tags: ['Multiple media types'],
    summary: 'Within `examples`',
    description:
      'This operation has a `requestBody` containing multiple media types with each containing a separately maintained example within `examples` at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
  }),
  postRequestBodyFormDataExample: oc
    .route({
      method: 'POST',
      path: '/requestBody-form-data-example',
      summary: 'Demo handling of formData',
      successDescription: 'Valid Token',
    })
    .output(TokenSchema),
}
