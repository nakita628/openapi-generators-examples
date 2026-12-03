import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FileVersionRetentionSchema, FileVersionRetentionsSchema } from '../components'

const t = initTRPC.create()

export const fileVersionRetentionsRouter = t.router({
  getFileVersionRetentions: t.procedure
    .input(
      v.partial(
        v.object({
          file_id: v.string(),
          file_version_id: v.string(),
          policy_id: v.string(),
          disposition_action: v.picklist(['permanently_delete', 'remove_retention']),
          disposition_before: v.string(),
          disposition_after: v.string(),
          limit: v.pipe(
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
          marker: v.string(),
        }),
      ),
    )
    .output(FileVersionRetentionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFileVersionRetentionsFileVersionRetentionId: t.procedure
    .input(v.object({ file_version_retention_id: v.string() }))
    .output(FileVersionRetentionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
