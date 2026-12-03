import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApiKeyIdsSchema } from '../components'

export const postApikeysModeImportFormat = os
  .route({
    method: 'POST',
    path: '/apikeys#mode=import&format',
    description: 'Import API keys from an external source, such as a CSV-formatted file.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      format: type("'csv'"),
      'failonwarnings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      mode: type("'import'"),
      body: type('string').describe(
        'The payload of the POST request to import API keys. For the payload format, see API Key File Format.',
      ),
    }),
  )
  .output(ApiKeyIdsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
