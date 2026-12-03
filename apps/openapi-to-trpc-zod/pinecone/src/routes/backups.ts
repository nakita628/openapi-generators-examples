import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        limit: z.int().min(1).max(100).default(10).exactOptional(),
        paginationToken: z.string().exactOptional(),
      }),
    )
    .output(BackupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupsBackupId: t.procedure
    .input(z.object({ backup_id: z.string() }))
    .output(BackupModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBackupsBackupId: t.procedure.input(z.object({ backup_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBackupsBackupIdCreateIndex: t.procedure
    .input(
      z.object({
        backup_id: z.string(),
        name: z
          .string()
          .min(1)
          .max(45)
          .meta({
            description:
              "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
            examples: ['example-index'],
          }),
        tags: IndexTagsSchema.exactOptional(),
        deletion_protection: DeletionProtectionSchema.exactOptional(),
      }),
    )
    .output(CreateIndexFromBackupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
