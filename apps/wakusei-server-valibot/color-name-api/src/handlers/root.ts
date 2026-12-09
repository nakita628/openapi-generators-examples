import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['Color Name API'] })),
        version: v.pipe(v.string(), v.metadata({ examples: ['v1'] })),
        description: v.pipe(
          v.string(),
          v.metadata({ examples: ['API for getting human-friendly names for hex colors'] }),
        ),
        endpoints: v.partial(
          v.object({
            colors: v.pipe(v.string(), v.metadata({ examples: ['/v1/?values=ff0000,00ff00'] })),
            colorsByPath: v.pipe(v.string(), v.metadata({ examples: ['/v1/ff0000,00ff00'] })),
            names: v.pipe(v.string(), v.metadata({ examples: ['/v1/names/:query'] })),
            lists: v.pipe(v.string(), v.metadata({ examples: ['/v1/lists/'] })),
            swatch: v.pipe(
              v.string(),
              v.metadata({ examples: ['/v1/swatch/?color=ff0000&name=Red'] }),
            ),
            docs: v.pipe(v.string(), v.metadata({ examples: ['/v1/docs/'] })),
            health: v.pipe(v.string(), v.metadata({ examples: ['/health'] })),
          }),
        ),
        documentation: v.pipe(v.string(), v.metadata({ examples: ['/openapi.yaml'] })),
        source: v.pipe(
          v.string(),
          v.metadata({ examples: ['https://github.com/meodai/color-name-api'] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
