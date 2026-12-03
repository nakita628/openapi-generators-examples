import { os } from '@orpc/server'
import * as z from 'zod'

export const getChart = os
  .route({
    method: 'GET',
    path: '/chart',
    summary: 'Generate a chart (GET)',
    description: 'Generate a chart based on the provided parameters.',
    successDescription: 'A generated chart image.',
  })
  .input(
    z.object({
      chart: z.string().exactOptional(),
      width: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      height: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      format: z.string().exactOptional(),
      backgroundColor: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChart = os
  .route({
    method: 'POST',
    path: '/chart',
    summary: 'Generate a chart (POST)',
    description: 'Generate a chart based on the provided configuration in the request body.',
    successDescription: 'A generated chart image.',
  })
  .input(
    z.object({
      backgroundColor: z
        .string()
        .meta({ description: 'The background color of the chart.' })
        .exactOptional(),
      chart: z
        .object({})
        .meta({ description: 'The chart configuration in JSON format.' })
        .exactOptional(),
      format: z
        .string()
        .meta({
          description: "The output format of the chart, e.g., 'png', 'jpg', 'svg', or 'webp'.",
        })
        .exactOptional(),
      height: z.int().meta({ description: 'The height of the chart in pixels.' }).exactOptional(),
      width: z.int().meta({ description: 'The width of the chart in pixels.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
