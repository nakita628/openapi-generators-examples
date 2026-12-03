import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const filesRouter = t.router({
  getFilesFileId: t.procedure.input(v.object({ file_id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchFilesFileId: t.procedure
    .input(
      v.object({
        file_id: v.string(),
        body: v.pipe(
          v.object({}),
          v.metadata({
            examples: [
              {
                data: { attributes: { name: 'new file name.jpg' }, id: '{file_id}', type: 'files' },
              },
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdVersions: t.procedure.input(v.object({ file_id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFilesFileIdVersionsVersionId: t.procedure
    .input(v.object({ file_id: v.string(), version_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
