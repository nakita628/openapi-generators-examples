import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TimePeriodCompactSchema, TimePeriodResponseSchema } from '../components'

const t = initTRPC.create()

export const timePeriodsRouter = t.router({
  getTimePeriods: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
        start_on: z.iso.date().exactOptional(),
        end_on: z.iso.date().exactOptional(),
        workspace: z.string(),
      }),
    )
    .output(z.object({ data: z.array(TimePeriodCompactSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimePeriodsTimePeriodGid: t.procedure
    .input(
      z.object({
        time_period_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: TimePeriodResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
