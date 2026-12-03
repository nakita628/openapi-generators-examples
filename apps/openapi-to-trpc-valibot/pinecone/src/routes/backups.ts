import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BackupListSchema,
  BackupModelSchema,
  CreateIndexFromBackupResponseSchema,
  DeletionProtectionSchema,
  IndexTagsSchema,
} from '../components'

const t = initTRPC.create()

export const backupsRouter = t.router({
  getBackups: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
        paginationToken: v.optional(v.string()),
      }),
    )
    .output(BackupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupsBackupId: t.procedure
    .input(v.object({ backup_id: v.string() }))
    .output(BackupModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBackupsBackupId: t.procedure.input(v.object({ backup_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBackupsBackupIdCreateIndex: t.procedure
    .input(
      v.object({
        backup_id: v.string(),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(45)),
          v.description(
            "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
          ),
          v.metadata({ examples: ['example-index'] }),
        ),
        tags: v.optional(IndexTagsSchema),
        deletion_protection: v.optional(DeletionProtectionSchema),
      }),
    )
    .output(CreateIndexFromBackupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
