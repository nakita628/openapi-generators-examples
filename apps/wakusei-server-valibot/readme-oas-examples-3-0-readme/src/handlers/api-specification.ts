import { os } from '@orpc/server'
import * as v from 'valibot'

export const getApiSpecification = os
  .route({
    method: 'GET',
    path: '/api-specification',
    tags: ['API Specification'],
    summary: 'Get metadata',
    description: 'Get API specification metadata.',
    successDescription: 'Successfully retrieved API specification metadata.',
  })
  .input(
    v.object({
      perPage: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSpecification = os
  .route({
    method: 'POST',
    path: '/api-specification',
    tags: ['API Specification'],
    summary: 'Upload specification',
    description:
      'Upload an API specification to ReadMe. Or, to use a newer solution see https://docs.readme.com/main/docs/rdme.',
    successStatus: 201,
    successDescription: 'The API specification was successfully uploaded.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiSpecificationId = os
  .route({
    method: 'PUT',
    path: '/api-specification/{id}',
    tags: ['API Specification'],
    summary: 'Update specification',
    description: 'Update an API specification in ReadMe.',
    successDescription: 'The API specification was updated.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiSpecificationId = os
  .route({
    method: 'DELETE',
    path: '/api-specification/{id}',
    tags: ['API Specification'],
    summary: 'Delete specification',
    description: 'Delete an API specification in ReadMe.',
    successStatus: 204,
    successDescription: 'The API specification was deleted.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
