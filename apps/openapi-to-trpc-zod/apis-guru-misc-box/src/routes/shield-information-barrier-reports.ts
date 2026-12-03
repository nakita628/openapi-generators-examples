import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ShieldInformationBarrierReferenceSchema,
  ShieldInformationBarrierReportSchema,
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
    .output(
      z.object({
        entries: z
          .array(ShieldInformationBarrierReportSchema)
          .meta({ description: 'A list of shield barrier reports.' })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that\nvalue exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
      }),
    )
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
