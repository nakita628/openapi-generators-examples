import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetV2LoggingOptionsResponseSchema } from '../components'

const t = initTRPC.create()

export const v2LoggingOptionsRouter = t.router({
  getV2LoggingOptions: t.procedure.output(GetV2LoggingOptionsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV2LoggingOptions: t.procedure
    .input(
      z.object({
        roleArn: z
          .string()
          .meta({ description: 'The ARN of the role that allows IoT to write to Cloudwatch logs.' })
          .exactOptional(),
        defaultLogLevel: z
          .enum(['DEBUG', 'INFO', 'ERROR', 'WARN', 'DISABLED'])
          .meta({ description: 'The default logging level.' })
          .exactOptional(),
        disableAllLogs: z
          .boolean()
          .meta({ description: 'If true all logs are disabled. The default is false.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
