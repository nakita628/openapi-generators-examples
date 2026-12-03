import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NextPageSchema, TimePeriodBaseSchema, TimePeriodCompactSchema } from '../components'

const t = initTRPC.create()

export const timePeriodsRouter = t.router({
  getTimePeriodsTimePeriodGid: t.procedure
    .input(
      z.object({
        time_period_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'display_name',
              'end_on',
              'parent',
              'parent.display_name',
              'parent.end_on',
              'parent.period',
              'parent.start_on',
              'period',
              'start_on',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: TimePeriodBaseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimePeriods: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.string().exactOptional(),
        start_on: z.iso.date().exactOptional(),
        end_on: z.iso.date().exactOptional(),
        workspace: z.string(),
        opt_fields: z
          .array(
            z.enum([
              'display_name',
              'end_on',
              'offset',
              'parent',
              'parent.display_name',
              'parent.end_on',
              'parent.period',
              'parent.start_on',
              'path',
              'period',
              'start_on',
              'uri',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(TimePeriodCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
