import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ColorBasicSchema,
  ColorSchema,
  ListDescriptionSchema,
  PossibleListsSchema,
} from '../components'

export const getV1Docs = os
  .route({
    method: 'GET',
    path: '/v1/docs/',
    summary: 'Get API Documentation',
    description: 'Serves the static HTML documentation page for the API.',
    successDescription: 'OK - Returns the HTML documentation page.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1 = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Names = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Lists = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Swatch = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
