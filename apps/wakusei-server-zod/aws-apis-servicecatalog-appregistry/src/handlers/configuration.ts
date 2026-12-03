import { os } from '@orpc/server'
import * as z from 'zod'
import { GetConfigurationResponseSchema, TagQueryConfigurationSchema } from '../components'

export const getConfiguration = os
  .route({
    method: 'GET',
    path: '/configuration',
    description: ' Retrieves a <code>TagKey</code> configuration from an account. ',
    successDescription: 'Success',
  })
  .output(GetConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConfiguration = os
  .route({
    method: 'PUT',
    path: '/configuration',
    description: ' Associates a <code>TagKey</code> configuration to an account. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      configuration: z
        .object({
          tagQueryConfiguration: z
            .intersection(
              TagQueryConfigurationSchema,
              z
                .any()
                .meta({ description: ' Includes the definition of a <code>tagQuery</code>. ' }),
            )
            .exactOptional(),
        })
        .meta({ description: ' Includes all of the AppRegistry settings. ' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
