import { os } from '@orpc/server'
import { type } from 'arktype'

export const getLicenseLicenseId = os
  .route({
    method: 'GET',
    path: '/license/{license_id}/',
    tags: ['Licenses'],
    summary: 'Retrieve a license',
    description:
      'Retrieves the details of a license.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested license, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(type({ license_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
