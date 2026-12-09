import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        name: z
          .string()
          .meta({ examples: ['Color Name API'] })
          .exactOptional(),
        version: z
          .string()
          .meta({ examples: ['v1'] })
          .exactOptional(),
        description: z
          .string()
          .meta({ examples: ['API for getting human-friendly names for hex colors'] })
          .exactOptional(),
        endpoints: z
          .object({
            colors: z
              .string()
              .meta({ examples: ['/v1/?values=ff0000,00ff00'] })
              .exactOptional(),
            colorsByPath: z
              .string()
              .meta({ examples: ['/v1/ff0000,00ff00'] })
              .exactOptional(),
            names: z
              .string()
              .meta({ examples: ['/v1/names/:query'] })
              .exactOptional(),
            lists: z
              .string()
              .meta({ examples: ['/v1/lists/'] })
              .exactOptional(),
            swatch: z
              .string()
              .meta({ examples: ['/v1/swatch/?color=ff0000&name=Red'] })
              .exactOptional(),
            docs: z
              .string()
              .meta({ examples: ['/v1/docs/'] })
              .exactOptional(),
            health: z
              .string()
              .meta({ examples: ['/health'] })
              .exactOptional(),
          })
          .exactOptional(),
        documentation: z
          .string()
          .meta({ examples: ['/openapi.yaml'] })
          .exactOptional(),
        source: z
          .string()
          .meta({ examples: ['https://github.com/meodai/color-name-api'] })
          .exactOptional(),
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
      z.object({
        status: z
          .literal('ok')
          .meta({ examples: ['ok'] })
          .exactOptional(),
        timestamp: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2025-12-08T10:30:00.000Z'] })
          .exactOptional(),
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
      z.object({
        list: PossibleListsSchema.exactOptional(),
        values: z.string().exactOptional(),
        noduplicates: z.stringbool().exactOptional(),
        goodnamesonly: z.stringbool().exactOptional(),
        description: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.object({
        colors: z.array(ColorSchema).exactOptional(),
        paletteTitle: z
          .string()
          .meta({
            description:
              'A creatively generated name for the color palette when multiple colors are requested',
          })
          .exactOptional(),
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
      z.object({
        name: z.string().min(3).exactOptional(),
        list: PossibleListsSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        colors: z
          .array(ColorBasicSchema)
          .meta({ description: 'Array of colors matching the search term' })
          .exactOptional(),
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
    .input(z.object({ list: PossibleListsSchema.exactOptional() }))
    .output(
      z.xor([
        z.object({
          availableColorNameLists: z
            .array(z.string())
            .meta({ description: 'Array of all available list keys' })
            .exactOptional(),
          listDescriptions: z
            .object({
              default: ListDescriptionSchema.exactOptional(),
              bestOf: ListDescriptionSchema.exactOptional(),
            })
            .meta({ description: 'Object containing descriptions for each list' })
            .exactOptional(),
        }),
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
      z.object({
        color: z.string().regex(/^([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/),
        name: z.string().exactOptional(),
      }),
    ),
}
