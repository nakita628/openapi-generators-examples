import { os } from '@orpc/server'
import * as z from 'zod'
import { MetricDatumSchema, PublishMetricsOutputSchema } from '../components'

export const postMetricsEnvironmentsEnvironmentName = os
  .route({
    method: 'POST',
    path: '/metrics/environments/{EnvironmentName}',
    description:
      ' <b>Internal only</b>. Publishes environment health metrics to Amazon CloudWatch.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      EnvironmentName: z
        .string()
        .regex(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
        .min(1)
        .max(80),
      MetricData: z
        .array(MetricDatumSchema)
        .meta({
          description:
            ' <b>Internal only</b>. Publishes metrics to Amazon CloudWatch. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
        }),
    }),
  )
  .output(PublishMetricsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
