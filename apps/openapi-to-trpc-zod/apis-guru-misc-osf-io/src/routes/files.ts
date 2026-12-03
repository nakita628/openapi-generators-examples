import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const filesRouter = t.router({
  getFilesFileId: t.procedure.input(z.object({ file_id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchFilesFileId: t.procedure
    .input(
      z.object({
        file_id: z.string(),
        body: z
          .object({})
          .meta({
            examples: [
              {
                data: { attributes: { name: 'new file name.jpg' }, id: '{file_id}', type: 'files' },
              },
            ],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdVersions: t.procedure.input(z.object({ file_id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFilesFileIdVersionsVersionId: t.procedure
    .input(z.object({ file_id: z.string(), version_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
