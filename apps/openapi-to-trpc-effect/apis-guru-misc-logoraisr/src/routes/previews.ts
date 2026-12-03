import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PreviewResponseSchema } from '../components'

const t = initTRPC.create()

export const previewsRouter = t.router({
  getPreviewsFileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PreviewResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
