import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'failonwarnings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'parameters?': type({ '[string]': StringSchema }),
      mode: type("'import'"),
      body: type('string').describe(
        'The POST request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
      ),
    }),
  )
  .output(RestApiSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
