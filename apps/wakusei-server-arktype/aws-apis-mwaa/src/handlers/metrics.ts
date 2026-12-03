import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      EnvironmentName: type('string')
        .and(/^[a-zA-Z][0-9a-zA-Z-_]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters')),
      MetricData: type(MetricDatumSchema)
        .array()
        .describe(
          ' <b>Internal only</b>. Publishes metrics to Amazon CloudWatch. To learn more about the metrics published to Amazon CloudWatch, see <a href="https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html">Amazon MWAA performance metrics in Amazon CloudWatch</a>.',
        ),
    }),
  )
  .output(PublishMetricsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
