import { os } from '@orpc/server'
import { type } from 'arktype'
import { CreateAnomalyDetectorResponseSchema, FrequencySchema, TagValueSchema } from '../components'

export const postCreateAnomalyDetector = os
  .route({
    method: 'POST',
    path: '/CreateAnomalyDetector',
    description: 'Creates an anomaly detector.',
    successDescription: 'Success',
  })
  .input(
    type({
      AnomalyDetectorName: type('string')
        .and(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The name of the detector.'),
      'AnomalyDetectorDescription?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A description of the detector.'),
      AnomalyDetectorConfig: type({
        'AnomalyDetectorFrequency?': type(FrequencySchema).and(
          type('unknown').describe('The frequency at which the detector analyzes its source data.'),
        ),
      }).describe("Contains information about a detector's configuration."),
      'KmsKeyArn?': type('string')
        .and(
          /arn:aws.*:kms:.*:[0-9]{12}:key\/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/,
        )
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the KMS key to use to encrypt your data.'),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the anomaly detector.',
      ),
    }),
  )
  .output(CreateAnomalyDetectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
