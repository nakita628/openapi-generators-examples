import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DimensionFilterListSchema,
  LambdaConfigurationSchema,
  MetricNameListSchema,
  SNSConfigurationSchema,
  UpdateAlertResponseSchema,
} from '../components'

const t = initTRPC.create()

export const UpdateAlertRouter = t.router({
  postUpdateAlert: t.procedure
    .input(
      z.object({
        AlertArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The ARN of the alert to update.' }),
        AlertDescription: z
          .string()
          .regex(/.*\S.*/)
          .max(256)
          .meta({ description: 'A description of the alert.' })
          .exactOptional(),
        AlertSensitivityThreshold: z
          .int()
          .min(0)
          .max(100)
          .meta({
            description: 'An integer from 0 to 100 specifying the alert sensitivity threshold.',
          })
          .exactOptional(),
        Action: z
          .object({
            SNSConfiguration: z
              .intersection(
                SNSConfigurationSchema,
                z.any().meta({ description: 'A configuration for an Amazon SNS channel.' }),
              )
              .exactOptional(),
            LambdaConfiguration: z
              .intersection(
                LambdaConfigurationSchema,
                z.any().meta({ description: 'A configuration for an AWS Lambda channel.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A configuration that specifies the action to perform when anomalies are detected.',
          })
          .exactOptional(),
        AlertFilters: z
          .object({
            MetricList: z
              .intersection(
                MetricNameListSchema,
                z
                  .any()
                  .meta({ description: 'The list of measures that you want to get alerts for.' }),
              )
              .exactOptional(),
            DimensionFilterList: z
              .intersection(
                DimensionFilterListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The list of DimensionFilter objects that are used for dimension-based filtering.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The configuration of the alert filters.' })
          .exactOptional(),
      }),
    )
    .output(UpdateAlertResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
