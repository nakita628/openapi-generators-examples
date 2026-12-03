import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const filesRouter = t.router({
  getFilesFileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFilesFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.String,
          body: Schema.Struct({}).annotate({
            jsonSchemaExamples: [
              {
                data: { attributes: { name: 'new file name.jpg' }, id: '{file_id}', type: 'files' },
              },
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdVersions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdVersionsVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ file_id: Schema.String, version_id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
