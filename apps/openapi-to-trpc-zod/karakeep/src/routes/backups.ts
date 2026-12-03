import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BackupIdSchema } from '../components'

const t = initTRPC.create()

export const backupsRouter = t.router({
  getBackups: t.procedure
    .output(
      z.object({
        backups: z.array(
          z.object({
            id: z.string(),
            userId: z.string(),
            assetId: z.string().nullable(),
            createdAt: z.iso.datetime({ offset: true }),
            size: z.number(),
            bookmarkCount: z.number(),
            status: z.enum(['pending', 'success', 'failure']),
            errorMessage: z.string().nullable().exactOptional(),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackups: t.procedure
    .output(
      z.object({
        id: z.string(),
        userId: z.string(),
        assetId: z.string().nullable(),
        createdAt: z.iso.datetime({ offset: true }),
        size: z.number(),
        bookmarkCount: z.number(),
        status: z.enum(['pending', 'success', 'failure']),
        errorMessage: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupsBackupId: t.procedure
    .input(z.object({ backupId: BackupIdSchema }))
    .output(
      z.object({
        id: z.string(),
        userId: z.string(),
        assetId: z.string().nullable(),
        createdAt: z.iso.datetime({ offset: true }),
        size: z.number(),
        bookmarkCount: z.number(),
        status: z.enum(['pending', 'success', 'failure']),
        errorMessage: z.string().nullable().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBackupsBackupId: t.procedure.input(z.object({ backupId: BackupIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBackupsBackupIdDownload: t.procedure
    .input(z.object({ backupId: BackupIdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
