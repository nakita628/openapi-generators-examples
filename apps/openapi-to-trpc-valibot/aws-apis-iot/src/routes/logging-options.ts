import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AwsArnSchema, GetLoggingOptionsResponseSchema, LogLevelSchema } from '../components'

const t = initTRPC.create()

export const loggingOptionsRouter = t.router({
  getLoggingOptions: t.procedure.output(GetLoggingOptionsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLoggingOptions: t.procedure
    .input(
      v.object({
        loggingOptionsPayload: v.pipe(
          v.partial(
            v.object({
              roleArn: v.intersect([
                AwsArnSchema,
                v.pipe(v.any(), v.description('The ARN of the IAM role that grants access.')),
              ]),
              logLevel: v.intersect([
                LogLevelSchema,
                v.pipe(v.any(), v.description('The log level.')),
              ]),
            }),
          ),
          v.description('Describes the logging options payload.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
