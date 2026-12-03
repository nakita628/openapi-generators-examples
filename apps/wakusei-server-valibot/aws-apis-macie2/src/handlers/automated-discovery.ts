import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GetAutomatedDiscoveryConfigurationResponseSchema,
  UpdateAutomatedDiscoveryConfigurationResponseSchema,
} from '../components'

export const getAutomatedDiscoveryConfiguration = os
  .route({
    method: 'GET',
    path: '/automated-discovery/configuration',
    description:
      'Retrieves the configuration settings and status of automated sensitive data discovery for an account.',
    successDescription: 'Success',
  })
  .output(GetAutomatedDiscoveryConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAutomatedDiscoveryConfiguration = os
  .route({
    method: 'PUT',
    path: '/automated-discovery/configuration',
    description: 'Enables or disables automated sensitive data discovery for an account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      status: v.pipe(
        v.picklist(['ENABLED', 'DISABLED']),
        v.description(
          'The status of the automated sensitive data discovery configuration for an Amazon Macie account. Valid values are:',
        ),
      ),
    }),
  )
  .output(UpdateAutomatedDiscoveryConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
