import { os } from '@orpc/server'
import * as v from 'valibot'

export const getChart = os
  .route({
    method: 'GET',
    path: '/chart',
    summary: 'Generate a chart (GET)',
    description: 'Generate a chart based on the provided parameters.',
    successDescription: 'A generated chart image.',
  })
  .input(
    v.object({
      chart: v.optional(v.string()),
      width: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      height: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      format: v.optional(v.string()),
      backgroundColor: v.optional(v.string()),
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
    v.partial(
      v.object({
        backgroundColor: v.pipe(v.string(), v.description('The background color of the chart.')),
        chart: v.pipe(v.object({}), v.description('The chart configuration in JSON format.')),
        format: v.pipe(
          v.string(),
          v.description("The output format of the chart, e.g., 'png', 'jpg', 'svg', or 'webp'."),
        ),
        height: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The height of the chart in pixels.'),
        ),
        width: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The width of the chart in pixels.'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
