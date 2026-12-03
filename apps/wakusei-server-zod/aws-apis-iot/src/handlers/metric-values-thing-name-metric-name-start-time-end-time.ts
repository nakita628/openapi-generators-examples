import { os } from '@orpc/server'
import * as z from 'zod'
import { ListMetricValuesResponseSchema } from '../components'

export const getMetricValuesThingNameMetricNameStartTimeEndTime = os
  .route({
    method: 'GET',
    path: '/metric-values#thingName&metricName&startTime&endTime',
    description:
      'Lists the values reported for an IoT Device Defender metric (device-side metric, cloud-side metric, or custom metric) by the given thing during the specified time period.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      thingName: z.string().min(1).max(128),
      metricName: z.string(),
      dimensionName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128)
        .exactOptional(),
      dimensionValueOperator: z.enum(['IN', 'NOT_IN']).exactOptional(),
      startTime: z.iso.datetime({ offset: true }),
      endTime: z.iso.datetime({ offset: true }),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
  )
  .output(ListMetricValuesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
