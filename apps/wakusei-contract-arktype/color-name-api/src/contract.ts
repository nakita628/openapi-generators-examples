import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'status?': "'ok'",
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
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
      type({
        'list?': PossibleListsSchema,
        'values?': type('string'),
        'noduplicates?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'goodnamesonly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'description?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'colors?': type(ColorSchema).array(),
        'paletteTitle?': type('string').describe(
          'A creatively generated name for the color palette when multiple colors are requested',
        ),
      }),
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
      type({
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
        ),
        'list?': PossibleListsSchema,
      }),
    )
    .output(
      type({
        'colors?': type(ColorBasicSchema)
          .array()
          .describe('Array of colors matching the search term'),
      }),
    ),
  getV1Lists: oc
    .route({
      method: 'GET',
      path: '/v1/lists/',
      summary: 'Get available color name lists',
      description:
        "Returns a list of available color name lists with descriptions and URLs to\nthe color list endpoints. If a specific list key is provided via the 'list' query parameter,\nonly the description for that list will be returned.\n",
    })
    .input(type({ 'list?': PossibleListsSchema }))
    .output(
      type(
        type({
          'availableColorNameLists?': type('string[]').describe('Array of all available list keys'),
          'listDescriptions?': type({
            'default?': ListDescriptionSchema,
            'bestOf?': ListDescriptionSchema,
          }).describe('Object containing descriptions for each list'),
        }),
      ).or(ListDescriptionSchema),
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
      type({
        color: type('string').and(/^([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/),
        'name?': type('string'),
      }),
    ),
}
