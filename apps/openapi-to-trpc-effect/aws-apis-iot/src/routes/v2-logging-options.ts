import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetV2LoggingOptionsResponseSchema } from '../components'

const t = initTRPC.create()

export const v2LoggingOptionsRouter = t.router({
  getV2LoggingOptions: t.procedure
    .output(Schema.toStandardSchemaV1(GetV2LoggingOptionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2LoggingOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roleArn: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ARN of the role that allows IoT to write to Cloudwatch logs.',
            }),
          ),
          defaultLogLevel: Schema.optionalKey(
            Schema.Literals(['DEBUG', 'INFO', 'ERROR', 'WARN', 'DISABLED']).annotate({
              description: 'The default logging level.',
            }),
          ),
          disableAllLogs: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true all logs are disabled. The default is false.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
