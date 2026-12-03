import { os } from '@orpc/server'
import * as z from 'zod'
import { UserSchema } from '../components'

export const getParameterExamplesParam1Param2 = os
  .route({
    method: 'GET',
    path: '/parameterExamples/{param1}/{param2}',
    tags: ['Multiple examples'],
    summary: 'Within `examples` (parameters)',
    description:
      'This operation has several parameters with examples alongside separately maintained example within `examples` at the Media Type Object level.\n\n📚 OpenAPI specification references:\n\n* [3.0.3 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#mediaTypeObject)\n\n* [3.1.0 Media Type Object](https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.1.0.md#mediaTypeObject)',
  })
  .input(z.object({ param1: z.string(), param2: z.string() }))
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putParameterExamplesParam1Param2 = os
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
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchParameterExamplesParam1Param2 = os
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
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
