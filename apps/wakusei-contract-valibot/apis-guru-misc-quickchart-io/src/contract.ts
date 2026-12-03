import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.object({
        text: v.optional(v.string()),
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
        margin: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.partial(
        v.object({
          format: v.pipe(
            v.string(),
            v.description("The output format of the QR code, e.g., 'png' or 'svg'."),
          ),
          height: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The height of the QR code in pixels.'),
          ),
          margin: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The margin around the QR code in pixels.'),
          ),
          text: v.pipe(v.string(), v.description('The text to be encoded in the QR code.')),
          width: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The width of the QR code in pixels.'),
          ),
        }),
      ),
    ),
}
