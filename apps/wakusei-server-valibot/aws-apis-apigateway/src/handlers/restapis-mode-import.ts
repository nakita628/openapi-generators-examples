import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      failonwarnings: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      parameters: v.optional(v.record(v.string(), StringSchema)),
      mode: v.literal('import'),
      body: v.pipe(
        v.string(),
        v.description(
          'The POST request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
        ),
      ),
    }),
  )
  .output(RestApiSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
