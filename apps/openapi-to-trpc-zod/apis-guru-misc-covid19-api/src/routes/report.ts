import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const reportRouter = t.router({
  getReportCountryAll: t.procedure
    .input(
      z.object({
        date: z.string(),
        'date-format': z
          .enum(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY'])
          .default('YYYY-MM-DD')
          .exactOptional(),
        format: z.enum(['json', 'xml']).default('json').exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          country: z.string().exactOptional(),
          date: z.string().exactOptional(),
          latitude: z.float32().exactOptional(),
          longitude: z.float32().exactOptional(),
          province: z
            .array(
              z.object({
                active: z.int().exactOptional(),
                confirmed: z.int().exactOptional(),
                deaths: z.int().exactOptional(),
                recovered: z.int().exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportCountryCode: t.procedure
    .input(
      z.object({
        code: z.string(),
        date: z.string(),
        'date-format': z
          .enum(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY'])
          .default('YYYY-MM-DD')
          .exactOptional(),
        format: z.enum(['json', 'xml']).default('json').exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          country: z.string().exactOptional(),
          date: z.string().exactOptional(),
          latitude: z.float32().exactOptional(),
          longitude: z.float32().exactOptional(),
          province: z
            .array(
              z.object({
                active: z.int().exactOptional(),
                confirmed: z.int().exactOptional(),
                deaths: z.int().exactOptional(),
                recovered: z.int().exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportCountryName: t.procedure
    .input(
      z.object({
        name: z.string(),
        date: z.string(),
        'date-format': z
          .enum(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY'])
          .default('YYYY-MM-DD')
          .exactOptional(),
        format: z.enum(['json', 'xml']).default('json').exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          country: z.string().exactOptional(),
          date: z.string().exactOptional(),
          latitude: z.float32().exactOptional(),
          longitude: z.float32().exactOptional(),
          province: z
            .array(
              z.object({
                active: z.int().exactOptional(),
                confirmed: z.int().exactOptional(),
                deaths: z.int().exactOptional(),
                recovered: z.int().exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportTotals: t.procedure
    .input(
      z.object({
        date: z.string().exactOptional(),
        'date-format': z
          .enum(['YYYY-MM-DD', 'YYYY-DD-MM', 'DD-MM-YYYY', 'MM-DD-YYYY'])
          .default('YYYY-MM-DD')
          .exactOptional(),
        format: z.enum(['json', 'xml']).default('json').exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          active: z.int().exactOptional(),
          confirmed: z.int().exactOptional(),
          critical: z.int().exactOptional(),
          date: z.string().exactOptional(),
          deaths: z.int().exactOptional(),
          recovered: z.int().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
