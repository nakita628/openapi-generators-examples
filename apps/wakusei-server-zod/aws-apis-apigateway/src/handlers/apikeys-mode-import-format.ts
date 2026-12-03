import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      format: z.literal('csv'),
      failonwarnings: z.stringbool().exactOptional(),
      mode: z.literal('import'),
      body: z
        .string()
        .meta({
          description:
            'The payload of the POST request to import API keys. For the payload format, see API Key File Format.',
        }),
    }),
  )
  .output(ApiKeyIdsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
