import { os } from '@orpc/server'
import * as z from 'zod'
import { RestApiSchema, StringSchema } from '../components'

export const postRestapisModeImport = os
  .route({
    method: 'POST',
    path: '/restapis#mode=import',
    description:
      'A feature of the API Gateway control service for creating a new API from an external API definition file.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      failonwarnings: z.stringbool().exactOptional(),
      parameters: z.record(z.string(), StringSchema).exactOptional(),
      mode: z.literal('import'),
      body: z
        .string()
        .meta({
          description:
            'The POST request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
        }),
    }),
  )
  .output(RestApiSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
