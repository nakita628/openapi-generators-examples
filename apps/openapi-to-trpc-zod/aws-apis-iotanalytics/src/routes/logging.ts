import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeLoggingOptionsResponseSchema,
  LoggingEnabledSchema,
  LoggingLevelSchema,
  RoleArnSchema,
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
                RoleArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The ARN of the role that grants permission to IoT Analytics to perform logging.',
                  }),
              )
              .exactOptional(),
            level: z
              .intersection(
                LoggingLevelSchema,
                z
                  .any()
                  .meta({ description: 'The logging level. Currently, only ERROR is supported.' }),
              )
              .exactOptional(),
            enabled: z
              .intersection(
                LoggingEnabledSchema,
                z.any().meta({ description: 'If true, logging is enabled for IoT Analytics.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about logging options.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
