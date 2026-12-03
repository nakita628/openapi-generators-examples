import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FileVersionLegalHoldSchema, FileVersionLegalHoldsSchema } from '../components'

const t = initTRPC.create()

export const fileVersionLegalHoldsRouter = t.router({
  getFileVersionLegalHoldsFileVersionLegalHoldId: t.procedure
    .input(z.object({ file_version_legal_hold_id: z.string() }))
    .output(FileVersionLegalHoldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileVersionLegalHolds: t.procedure
    .input(
      z.object({
        policy_id: z.string(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(FileVersionLegalHoldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
