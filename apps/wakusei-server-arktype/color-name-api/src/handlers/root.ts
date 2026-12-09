import { os } from '@orpc/server'
import { type } from 'arktype'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    summary: 'Get API metadata and discovery information',
    description:
      'Returns metadata about the API including available endpoints, version information,\nand links to documentation. This endpoint is useful for API discovery and provides\na quick overview of all available endpoints.\n',
    successDescription: 'OK - Returns API metadata',
  })
  .output(
    type({
      'name?': 'string',
      'version?': 'string',
      'description?': 'string',
      'endpoints?': type({
        'colors?': 'string',
        'colorsByPath?': 'string',
        'names?': 'string',
        'lists?': 'string',
        'swatch?': 'string',
        'docs?': 'string',
        'health?': 'string',
      }),
      'documentation?': 'string',
      'source?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
