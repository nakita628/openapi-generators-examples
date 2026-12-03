import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeLoggingOptionsResponseSchema,
  LoggingLevelSchema,
  PutLoggingOptionsResponseSchema,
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
            level: z
              .intersection(
                LoggingLevelSchema,
                z.any().meta({ description: 'The IoT SiteWise logging verbosity level.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains logging options.' }),
      }),
    )
    .output(PutLoggingOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
