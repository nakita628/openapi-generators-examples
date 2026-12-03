import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AmazonResourceNameSchema,
  DescribeLoggingOptionsResponseSchema,
  DetectorDebugOptionsSchema,
  LoggingEnabledSchema,
  LoggingLevelSchema,
} from '../components'

const t = initTRPC.create()

export const loggingRouter = t.router({
  getLogging: t.procedure.output(DescribeLoggingOptionsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putLogging: t.procedure
    .input(
      z.object({
        loggingOptions: z
          .object({
            roleArn: z
              .intersection(
                AmazonResourceNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ARN of the role that grants permission to AWS IoT Events to perform logging.',
                  }),
              )
              .exactOptional(),
            level: z
              .intersection(LoggingLevelSchema, z.any().meta({ description: 'The logging level.' }))
              .exactOptional(),
            enabled: z
              .intersection(
                LoggingEnabledSchema,
                z.any().meta({ description: 'If TRUE, logging is enabled for AWS IoT Events.' }),
              )
              .exactOptional(),
            detectorDebugOptions: z
              .intersection(
                DetectorDebugOptionsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Information that identifies those detector models and their detectors (instances) for which the logging level is given.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The values of the AWS IoT Events logging options.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
