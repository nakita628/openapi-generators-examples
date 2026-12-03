import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ShieldInformationBarrierReferenceSchema,
  ShieldInformationBarrierReportSchema,
  ShieldInformationBarrierReportsSchema,
} from '../components'

const t = initTRPC.create()

export const shieldInformationBarrierReportsRouter = t.router({
  getShieldInformationBarrierReports: t.procedure
    .input(
      z.object({
        shield_information_barrier_id: z.string(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(ShieldInformationBarrierReportsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShieldInformationBarrierReports: t.procedure
    .input(ShieldInformationBarrierReferenceSchema)
    .output(ShieldInformationBarrierReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShieldInformationBarrierReportsShieldInformationBarrierReportId: t.procedure
    .input(z.object({ shield_information_barrier_report_id: z.string() }))
    .output(ShieldInformationBarrierReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
