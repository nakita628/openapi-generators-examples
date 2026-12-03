import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApiSpecification = os
  .route({
    method: 'GET',
    path: '/api-specification',
    tags: ['API Specification'],
    description: 'Get API specification metadata',
    successDescription: 'Successfully retrieved API specification metadata.',
  })
  .input(
    type({
      'perPage?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSpecification = os
  .route({
    method: 'POST',
    path: '/api-specification',
    tags: ['API Specification'],
    description:
      'Upload an API specification to ReadMe. Or, to use a newer solution see https://docs.readme.com/guides/docs/automatically-sync-api-specification-with-github',
    successStatus: 201,
    successDescription: 'The API specification successfully imported',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiSpecificationId = os
  .route({
    method: 'PUT',
    path: '/api-specification/{id}',
    tags: ['API Specification'],
    description: 'Update an API specification in ReadMe',
    successDescription: 'The API specification was updated',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiSpecificationId = os
  .route({
    method: 'DELETE',
    path: '/api-specification/{id}',
    tags: ['API Specification'],
    description: 'Delete an API specification in ReadMe',
    successStatus: 204,
    successDescription: 'The API specification was deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
