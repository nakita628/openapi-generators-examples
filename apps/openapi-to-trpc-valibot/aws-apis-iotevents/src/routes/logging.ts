import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        loggingOptions: v.pipe(
          v.partial(
            v.object({
              roleArn: v.intersect([
                AmazonResourceNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The ARN of the role that grants permission to AWS IoT Events to perform logging.',
                  ),
                ),
              ]),
              level: v.intersect([
                LoggingLevelSchema,
                v.pipe(v.any(), v.description('The logging level.')),
              ]),
              enabled: v.intersect([
                LoggingEnabledSchema,
                v.pipe(v.any(), v.description('If TRUE, logging is enabled for AWS IoT Events.')),
              ]),
              detectorDebugOptions: v.intersect([
                DetectorDebugOptionsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Information that identifies those detector models and their detectors (instances) for which the logging level is given.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The values of the AWS IoT Events logging options.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
