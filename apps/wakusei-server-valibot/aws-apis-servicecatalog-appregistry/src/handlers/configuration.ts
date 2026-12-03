import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      configuration: v.pipe(
        v.partial(
          v.object({
            tagQueryConfiguration: v.intersect([
              TagQueryConfigurationSchema,
              v.pipe(
                v.any(),
                v.description(' Includes the definition of a <code>tagQuery</code>. '),
              ),
            ]),
          }),
        ),
        v.description(' Includes all of the AppRegistry settings. '),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
