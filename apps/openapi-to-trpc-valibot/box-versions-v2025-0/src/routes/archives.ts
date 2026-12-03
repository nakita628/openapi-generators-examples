import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArchiveSchema, ArchivesSchema } from '../components'

const t = initTRPC.create()

export const archivesRouter = t.router({
  getArchives: t.procedure
    .input(
      v.partial(
        v.object({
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
    .output(ArchivesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postArchives: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the archive.'),
          v.metadata({ examples: ['Some Archive'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the archive.'),
            v.metadata({ examples: ['This is an archive for important documents.'] }),
          ),
        ),
        storage_policy_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the storage policy that the archive is assigned to.'),
            v.metadata({ examples: ['100001'] }),
          ),
        ),
      }),
    )
    .output(ArchiveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putArchivesArchiveId: t.procedure
    .input(
      v.object({
        archive_id: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the archive.'),
            v.metadata({ examples: ['Some Archive'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the archive.'),
            v.metadata({ examples: ['This is an archive for important documents.'] }),
          ),
        ),
      }),
    )
    .output(ArchiveSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteArchivesArchiveId: t.procedure.input(v.object({ archive_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
