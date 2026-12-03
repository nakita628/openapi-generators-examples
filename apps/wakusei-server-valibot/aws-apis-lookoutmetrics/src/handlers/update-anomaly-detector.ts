import { os } from '@orpc/server'
import * as v from 'valibot'
import { FrequencySchema, UpdateAnomalyDetectorResponseSchema } from '../components'

export const postUpdateAnomalyDetector = os
  .route({
    method: 'POST',
    path: '/UpdateAnomalyDetector',
    description:
      "Updates a detector. After activation, you can only change a detector's ingestion delay and description.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      AnomalyDetectorArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
        v.description('The ARN of the detector to update.'),
      ),
      KmsKeyArn: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /arn:aws.*:kms:.*:[0-9]{12}:key\/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/,
            ),
            v.minCodePoints(20),
            v.maxCodePoints(2048),
          ),
          v.description('The Amazon Resource Name (ARN) of an AWS KMS encryption key.'),
        ),
      ),
      AnomalyDetectorDescription: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The updated detector description.'),
        ),
      ),
      AnomalyDetectorConfig: v.optional(
        v.pipe(
          v.partial(
            v.object({
              AnomalyDetectorFrequency: v.intersect([
                FrequencySchema,
                v.pipe(
                  v.any(),
                  v.description('The frequency at which the detector analyzes its source data.'),
                ),
              ]),
            }),
          ),
          v.description("Contains information about a detector's configuration."),
        ),
      ),
    }),
  )
  .output(UpdateAnomalyDetectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
