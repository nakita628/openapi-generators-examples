import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AwsArnSchema, GetLoggingOptionsResponseSchema, LogLevelSchema } from '../components'

const t = initTRPC.create()

export const loggingOptionsRouter = t.router({
  getLoggingOptions: t.procedure.output(GetLoggingOptionsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLoggingOptions: t.procedure
    .input(
      z.object({
        loggingOptionsPayload: z
          .object({
            roleArn: z
              .intersection(
                AwsArnSchema,
                z.any().meta({ description: 'The ARN of the IAM role that grants access.' }),
              )
              .exactOptional(),
            logLevel: z
              .intersection(LogLevelSchema, z.any().meta({ description: 'The log level.' }))
              .exactOptional(),
          })
          .meta({ description: 'Describes the logging options payload.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
