import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      enterprise_id: v.string(),
      categories: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  )
  .output(EnterpriseConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
