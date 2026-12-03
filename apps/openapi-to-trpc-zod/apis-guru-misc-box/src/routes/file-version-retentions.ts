import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FileVersionRetentionSchema, FileVersionRetentionsSchema } from '../components'

const t = initTRPC.create()

export const fileVersionRetentionsRouter = t.router({
  getFileVersionRetentions: t.procedure
    .input(
      z.object({
        file_id: z.string().exactOptional(),
        file_version_id: z.string().exactOptional(),
        policy_id: z.string().exactOptional(),
        disposition_action: z.enum(['permanently_delete', 'remove_retention']).exactOptional(),
        disposition_before: z.string().exactOptional(),
        disposition_after: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
        marker: z.string().exactOptional(),
      }),
    )
    .output(FileVersionRetentionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileVersionRetentionsFileVersionRetentionId: t.procedure
    .input(z.object({ file_version_retention_id: z.string() }))
    .output(FileVersionRetentionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
