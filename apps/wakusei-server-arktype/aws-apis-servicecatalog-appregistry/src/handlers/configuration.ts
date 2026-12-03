import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      configuration: type({
        'tagQueryConfiguration?': type(TagQueryConfigurationSchema).and(
          type('unknown').describe(' Includes the definition of a <code>tagQuery</code>. '),
        ),
      }).describe(' Includes all of the AppRegistry settings. '),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
