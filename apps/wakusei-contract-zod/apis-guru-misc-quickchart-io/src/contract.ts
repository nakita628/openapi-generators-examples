import { oc } from '@orpc/contract'
import * as z from 'zod'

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
      z.object({
        chart: z.string().exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        format: z.string().exactOptional(),
        backgroundColor: z.string().exactOptional(),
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
      z.object({
        text: z.string().exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        format: z.string().exactOptional(),
        margin: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        format: z
          .string()
          .meta({ description: "The output format of the QR code, e.g., 'png' or 'svg'." })
          .exactOptional(),
        height: z
          .int()
          .meta({ description: 'The height of the QR code in pixels.' })
          .exactOptional(),
        margin: z
          .int()
          .meta({ description: 'The margin around the QR code in pixels.' })
          .exactOptional(),
        text: z
          .string()
          .meta({ description: 'The text to be encoded in the QR code.' })
          .exactOptional(),
        width: z.int().meta({ description: 'The width of the QR code in pixels.' }).exactOptional(),
      }),
    ),
}
