import { os } from '@orpc/server'
import { type } from 'arktype'

export const postSwagger = os
  .route({
    method: 'POST',
    path: '/swagger',
    tags: ['Swagger'],
    description:
      'DEPRECATED. Instead use https://docs.readme.com/developers/reference/api-specification#uploadapispecification to upload a Swagger file to ReadMe',
    deprecated: true,
    successStatus: 201,
    successDescription: 'The Swagger file was successfully imported',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSwaggerId = os
  .route({
    method: 'PUT',
    path: '/swagger/{id}',
    tags: ['Swagger'],
    description:
      'DEPRECATED. Instead, use https://docs.readme.com/developers/reference/api-specification#updateapispecification to update a Swagger file.',
    deprecated: true,
    successDescription: 'The Swagger file was successfully updated',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSwaggerId = os
  .route({
    method: 'DELETE',
    path: '/swagger/{id}',
    tags: ['Swagger'],
    description:
      'DEPRECATED. Instead, use https://docs.readme.com/developers/reference/api-specification#deleteapispecification to delete a Swagger file in ReadMe',
    deprecated: true,
    successStatus: 204,
    successDescription: 'The Swagger file was successfully deleted',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
