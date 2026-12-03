import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        loggingOptions: v.pipe(
          v.partial(
            v.object({
              level: v.intersect([
                LoggingLevelSchema,
                v.pipe(v.any(), v.description('The IoT SiteWise logging verbosity level.')),
              ]),
            }),
          ),
          v.description('Contains logging options.'),
        ),
      }),
    )
    .output(PutLoggingOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
