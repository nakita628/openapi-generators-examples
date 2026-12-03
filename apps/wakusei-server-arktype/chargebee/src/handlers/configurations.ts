import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConfigurationSchema } from '../components'

export const getConfigurations = os
  .route({
    method: 'GET',
    path: '/configurations',
    tags: ['configurations'],
    summary: 'List site configurations',
    description: 'Returns a list of your domain and product catalog version details.\n',
  })
  .output(
    type({
      configurations: type(
        ConfigurationSchema.describe('Resource object representing configuration'),
      )
        .array()
        .describe('Resource object representing configuration\n'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
