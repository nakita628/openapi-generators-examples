import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateAnomalyDetectorResponseSchema, FrequencySchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const CreateAnomalyDetectorRouter = t.router({
  postCreateAnomalyDetector: t.procedure
    .input(
      z.object({
        AnomalyDetectorName: z
          .string()
          .regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
          .min(1)
          .max(63)
          .meta({ description: 'The name of the detector.' }),
        AnomalyDetectorDescription: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(256)
          .meta({ description: 'A description of the detector.' })
          .exactOptional(),
        AnomalyDetectorConfig: z
          .object({
            AnomalyDetectorFrequency: z
              .intersection(
                FrequencySchema,
                z
                  .any()
                  .meta({
                    description: 'The frequency at which the detector analyzes its source data.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: "Contains information about a detector's configuration." }),
        KmsKeyArn: z
          .string()
          .regex(
            /arn:aws.*:kms:.*:[0-9]{12}:key\/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/,
          )
          .min(20)
          .max(2048)
          .meta({ description: 'The ARN of the KMS key to use to encrypt your data.' })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A list of <a href="https://docs.aws.amazon.com/lookoutmetrics/latest/dev/detectors-tags.html">tags</a> to apply to the anomaly detector.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateAnomalyDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
