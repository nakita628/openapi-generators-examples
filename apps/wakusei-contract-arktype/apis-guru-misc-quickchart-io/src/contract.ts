import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getChart: oc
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
    ),
  postChart: oc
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
    ),
  getQr: oc
    .route({
      method: 'GET',
      path: '/qr',
      summary: 'Generate a QR code (GET)',
      description: 'Generate a QR code based on the provided parameters.',
      successDescription: 'A generated QR code image.',
    })
    .input(
      type({
        'text?': type('string'),
        'width?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'height?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': type('string'),
        'margin?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  postQr: oc
    .route({
      method: 'POST',
      path: '/qr',
      summary: 'Generate a QR code (POST)',
      description: 'Generate a QR code based on the provided configuration in the request body.',
      successDescription: 'A generated QR code image.',
    })
    .input(
      type({
        'format?': type('string').describe(
          "The output format of the QR code, e.g., 'png' or 'svg'.",
        ),
        'height?': type('number.integer').describe('The height of the QR code in pixels.'),
        'margin?': type('number.integer').describe('The margin around the QR code in pixels.'),
        'text?': type('string').describe('The text to be encoded in the QR code.'),
        'width?': type('number.integer').describe('The width of the QR code in pixels.'),
      }),
    ),
}
