import { os } from '@orpc/server'
import { type } from 'arktype'

export const getChart = os
  .route({
    method: 'GET',
    path: '/chart',
    summary: 'Generate a chart (GET)',
    description: 'Generate a chart based on the provided parameters.',
    successDescription: 'A generated chart image.',
  })
  .input(
    type({
      'chart?': type('string'),
      'width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'height?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type('string'),
      'backgroundColor?': type('string'),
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
    type({
      'backgroundColor?': type('string').describe('The background color of the chart.'),
      'chart?': type({}).describe('The chart configuration in JSON format.'),
      'format?': type('string').describe(
        "The output format of the chart, e.g., 'png', 'jpg', 'svg', or 'webp'.",
      ),
      'height?': type('number.integer').describe('The height of the chart in pixels.'),
      'width?': type('number.integer').describe('The width of the chart in pixels.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
