import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ColorBasicSchema,
  ColorSchema,
  ListDescriptionSchema,
  PossibleListsSchema,
} from './components'

export const contract = {
  get: oc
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
    ),
  getHealth: oc
    .route({
      method: 'GET',
      path: '/health',
      summary: 'Health check endpoint',
      description:
        'Returns the health status of the API. This endpoint is useful for monitoring,\nuptime checks, and load balancer health checks. Always returns a 200 status\nwhen the API is operational.\n',
      successDescription: 'OK - API is healthy and operational',
    })
    .output(
      v.partial(
        v.object({
          status: v.pipe(v.literal('ok'), v.metadata({ examples: ['ok'] })),
          timestamp: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2025-12-08T10:30:00.000Z'] }),
          ),
        }),
      ),
    ),
  getV1Docs: oc.route({
    method: 'GET',
    path: '/v1/docs/',
    summary: 'Get API Documentation',
    description: 'Serves the static HTML documentation page for the API.',
    successDescription: 'OK - Returns the HTML documentation page.',
  }),
  getV1: oc
    .route({
      method: 'GET',
      path: '/v1/',
      summary: 'Get color names for specific hex values',
      description:
        "Returns an array of colors from the specified list, with distance calculations \nto show how close each match is to the requested colors. When providing multiple \nvalues, the endpoint will find the closest match for each color.\n\nIf no colors are provided, returns all colors from the specified list.\n\nWhen the server has socket.io enabled, this endpoint will also emit a 'colors' event\nwith the same response data to all connected socket clients.\n",
    })
    .input(
      v.object({
        list: v.optional(PossibleListsSchema),
        values: v.optional(v.string()),
        noduplicates: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        goodnamesonly: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          colors: v.array(ColorSchema),
          paletteTitle: v.pipe(
            v.string(),
            v.description(
              'A creatively generated name for the color palette when multiple colors are requested',
            ),
          ),
        }),
      ),
    ),
  getV1Names: oc
    .route({
      method: 'GET',
      path: '/v1/names/',
      summary: 'Search for colors by name',
      description:
        'Returns colors whose names contain the search string. The search is case-insensitive.\nThe search string must be at least 3 characters long.\n',
    })
    .input(
      v.object({
        name: v.optional(v.pipe(v.string(), v.minCodePoints(3))),
        list: v.optional(PossibleListsSchema),
      }),
    )
    .output(
      v.partial(
        v.object({
          colors: v.pipe(
            v.array(ColorBasicSchema),
            v.description('Array of colors matching the search term'),
          ),
        }),
      ),
    ),
  getV1Lists: oc
    .route({
      method: 'GET',
      path: '/v1/lists/',
      summary: 'Get available color name lists',
      description:
        "Returns a list of available color name lists with descriptions and URLs to\nthe color list endpoints. If a specific list key is provided via the 'list' query parameter,\nonly the description for that list will be returned.\n",
    })
    .input(v.object({ list: v.optional(PossibleListsSchema) }))
    .output(
      v.union([
        v.partial(
          v.object({
            availableColorNameLists: v.pipe(
              v.array(v.string()),
              v.description('Array of all available list keys'),
            ),
            listDescriptions: v.pipe(
              v.partial(
                v.object({ default: ListDescriptionSchema, bestOf: ListDescriptionSchema }),
              ),
              v.description('Object containing descriptions for each list'),
            ),
          }),
        ),
        ListDescriptionSchema,
      ]),
    ),
  getV1Swatch: oc
    .route({
      method: 'GET',
      path: '/v1/swatch/',
      summary: 'Generate a color swatch for any color',
      description:
        'Generates an SVG swatch representation of a color. The swatch can include \nthe color name if provided. The SVG is designed to be visually appealing \nand readable across different backgrounds.\n',
    })
    .input(
      v.object({
        color: v.pipe(v.string(), v.regex(/^([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/)),
        name: v.optional(v.string()),
      }),
    ),
}
