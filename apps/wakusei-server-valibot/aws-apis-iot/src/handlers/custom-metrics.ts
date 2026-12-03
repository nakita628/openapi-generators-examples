import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListCustomMetricsResponseSchema } from '../components'

export const getCustomMetrics = os
  .route({
    method: 'GET',
    path: '/custom-metrics',
    description:
      '<p> Lists your Device Defender detect custom metrics. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListCustomMetrics</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
    }),
  )
  .output(ListCustomMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
