import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArchiveSchema, ArchivesSchema } from '../components'

const t = initTRPC.create()

export const archivesRouter = t.router({
  getArchives: t.procedure
    .input(
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
        marker: z.string().exactOptional(),
      }),
    )
    .output(ArchivesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postArchives: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .meta({ description: 'The name of the archive.', examples: ['Some Archive'] }),
        description: z
          .string()
          .meta({
            description: 'The description of the archive.',
            examples: ['This is an archive for important documents.'],
          })
          .exactOptional(),
        storage_policy_id: z
          .string()
          .meta({
            description: 'The ID of the storage policy that the archive is assigned to.',
            examples: ['100001'],
          })
          .exactOptional(),
      }),
    )
    .output(ArchiveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putArchivesArchiveId: t.procedure
    .input(
      z.object({
        archive_id: z.string(),
        name: z
          .string()
          .meta({ description: 'The name of the archive.', examples: ['Some Archive'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The description of the archive.',
            examples: ['This is an archive for important documents.'],
          })
          .exactOptional(),
      }),
    )
    .output(ArchiveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteArchivesArchiveId: t.procedure.input(z.object({ archive_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
