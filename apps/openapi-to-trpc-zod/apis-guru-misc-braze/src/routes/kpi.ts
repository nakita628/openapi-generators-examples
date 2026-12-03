import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const kpiRouter = t.router({
  getKpiDauDataSeries: t.procedure
    .input(
      z.object({
        length: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
        ending_at: z
          .string()
          .meta({ examples: ['2018-06-28T23:59:59-5:00'] })
          .exactOptional(),
        app_id: z
          .string()
          .meta({ examples: ['{{app_identifier}}'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKpiMauDataSeries: t.procedure
    .input(
      z.object({
        length: z
          .string()
          .meta({ examples: ['7'] })
          .exactOptional(),
        ending_at: z
          .string()
          .meta({ examples: ['2018-06-28T23:59:59-05:00'] })
          .exactOptional(),
        app_id: z
          .string()
          .meta({ examples: ['{{app_identifier}}'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKpiNewUsersDataSeries: t.procedure
    .input(
      z.object({
        length: z
          .string()
          .meta({ examples: ['14'] })
          .exactOptional(),
        ending_at: z
          .string()
          .meta({ examples: ['2018-06-28T23:59:59-5:00'] })
          .exactOptional(),
        app_id: z
          .string()
          .meta({ examples: ['{{app_identifier}}'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKpiUninstallsDataSeries: t.procedure
    .input(
      z.object({
        length: z
          .string()
          .meta({ examples: ['14'] })
          .exactOptional(),
        ending_at: z
          .string()
          .meta({ examples: ['2018-06-28T23:59:59-5:00'] })
          .exactOptional(),
        app_id: z
          .string()
          .meta({ examples: ['{{app_identifier}}'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
