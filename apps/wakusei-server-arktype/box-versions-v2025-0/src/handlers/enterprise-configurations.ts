import { os } from '@orpc/server'
import { type } from 'arktype'
import { EnterpriseConfigurationSchema } from '../components'

export const getEnterpriseConfigurationsEnterpriseId = os
  .route({
    method: 'GET',
    path: '/enterprise_configurations/{enterprise_id}',
    tags: ['Enterprise Configurations'],
    summary: 'Get enterprise configuration',
    description: 'Retrieves the configuration for an enterprise.',
    successDescription: 'Returns the enterprise configuration.',
  })
  .input(
    type({
      enterprise_id: type('string'),
      categories: type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(EnterpriseConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
