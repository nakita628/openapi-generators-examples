import { os } from '@orpc/server'
import * as z from 'zod'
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
    z
      .object({
        configurations: z
          .array(
            ConfigurationSchema.meta({ description: 'Resource object representing configuration' }),
          )
          .meta({ description: 'Resource object representing configuration\n', examples: [null] }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
