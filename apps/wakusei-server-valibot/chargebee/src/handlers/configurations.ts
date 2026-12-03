import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.object({
        configurations: v.pipe(
          v.array(
            v.pipe(
              ConfigurationSchema,
              v.description('Resource object representing configuration'),
            ),
          ),
          v.description('Resource object representing configuration\n'),
          v.metadata({ examples: [null] }),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
