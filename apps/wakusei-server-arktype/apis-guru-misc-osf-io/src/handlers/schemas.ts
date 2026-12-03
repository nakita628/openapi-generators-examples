import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSchemasRegistrations = os
  .route({
    method: 'GET',
    path: '/schemas/registrations/',
    tags: ['Registration Schemas'],
    summary: 'Retrieve a list of Registration Schemas',
    description:
      'Retrieve a paginated list of all active Registration Schemas. Registration Schemas describe the supplemental questions that accompany a registration. Registration Schemas are read-only for API users.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\nThe `data` key contains an array of 10 Registration Schemas. Each resource in the array is a separate Registration Schemas object.\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n#### Errors\nThis request should never return an error.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchemasRegistrationsRegistrationSchemaId = os
  .route({
    method: 'GET',
    path: '/schemas/registrations/{registration_schema_id}',
    tags: ['Registration Schemas'],
    summary: 'Retrieve a Registration Schema',
    description:
      'Retrieves the details of a given Registration Schema. Registration Schemas defines the desired supplemental information that should accompany be included in a Registration. Registration Schemas are Read-only to API users.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested Registration Schemas, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(type({ registration_schema_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
