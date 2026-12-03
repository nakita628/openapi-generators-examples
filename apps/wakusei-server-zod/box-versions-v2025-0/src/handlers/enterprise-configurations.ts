import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      enterprise_id: z.string(),
      categories: z.preprocess(
        (val) => {
          if (typeof val !== 'string') return val
          const text = val
          return text === '' ? [] : text.split(',')
        },
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      ),
    }),
  )
  .output(EnterpriseConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
