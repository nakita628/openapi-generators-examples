import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OperationSchema, UploadSessionSchema } from '../components'

const t = initTRPC.create()

export const snapshotsRouter = t.router({
  putSnapshotsUploadsSessionId: t.procedure
    .input(z.object({ 'session-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotsUploadsSessionId: t.procedure
    .input(z.object({ 'session-id': z.string() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnapshotsUploadsSessionId: t.procedure
    .input(z.object({ 'session-id': z.string() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotsProjectIdLanguage: t.procedure
    .input(
      z.object({
        'project-id': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        language: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotsProjectIdLanguage: t.procedure
    .input(
      z.object({
        'project-id': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        language: z.string(),
        commit: z.string(),
        date: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(UploadSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
