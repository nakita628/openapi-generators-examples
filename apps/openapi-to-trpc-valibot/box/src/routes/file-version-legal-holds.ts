import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FileVersionLegalHoldSchema, FileVersionLegalHoldsSchema } from '../components'

const t = initTRPC.create()

export const fileVersionLegalHoldsRouter = t.router({
  getFileVersionLegalHoldsFileVersionLegalHoldId: t.procedure
    .input(v.object({ file_version_legal_hold_id: v.string() }))
    .output(FileVersionLegalHoldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileVersionLegalHolds: t.procedure
    .input(
      v.object({
        policy_id: v.string(),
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
    .output(FileVersionLegalHoldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
