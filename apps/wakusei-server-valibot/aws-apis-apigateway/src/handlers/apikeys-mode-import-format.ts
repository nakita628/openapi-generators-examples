import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      format: v.literal('csv'),
      failonwarnings: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      mode: v.literal('import'),
      body: v.pipe(
        v.string(),
        v.description(
          'The payload of the POST request to import API keys. For the payload format, see API Key File Format.',
        ),
      ),
    }),
  )
  .output(ApiKeyIdsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
