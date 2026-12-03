import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetV2LoggingOptionsResponseSchema } from '../components'

const t = initTRPC.create()

export const v2LoggingOptionsRouter = t.router({
  getV2LoggingOptions: t.procedure.output(GetV2LoggingOptionsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2LoggingOptions: t.procedure
    .input(
      v.partial(
        v.object({
          roleArn: v.pipe(
            v.string(),
            v.description('The ARN of the role that allows IoT to write to Cloudwatch logs.'),
          ),
          defaultLogLevel: v.pipe(
            v.picklist(['DEBUG', 'INFO', 'ERROR', 'WARN', 'DISABLED']),
            v.description('The default logging level.'),
          ),
          disableAllLogs: v.pipe(
            v.boolean(),
            v.description('If true all logs are disabled. The default is false.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
