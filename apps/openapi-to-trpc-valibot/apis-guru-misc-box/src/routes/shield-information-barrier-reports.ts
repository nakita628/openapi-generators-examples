import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ShieldInformationBarrierReferenceSchema,
  ShieldInformationBarrierReportSchema,
} from '../components'

const t = initTRPC.create()

export const shieldInformationBarrierReportsRouter = t.router({
  getShieldInformationBarrierReports: t.procedure
    .input(
      v.object({
        shield_information_barrier_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          entries: v.pipe(
            v.array(ShieldInformationBarrierReportSchema),
            v.description('A list of shield barrier reports.'),
          ),
          limit: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that\nvalue exceeded the maximum value\nallowed. The maximum value varies by API.',
            ),
            v.metadata({ examples: [1000] }),
          ),
          next_marker: v.pipe(
            v.string(),
            v.description('The marker for the start of the next page of results.'),
            v.metadata({ examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'] }),
          ),
        }),
      ),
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
    .input(v.object({ shield_information_barrier_report_id: v.string() }))
    .output(ShieldInformationBarrierReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
