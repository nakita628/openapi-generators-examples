import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const typebotsRouter = t.router({
  getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          typebotId: Schema.String,
          resultId: Schema.String,
          blockId: Schema.String,
          fileName: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTypebotsTypebotIdWhatsappMediaMediaId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ typebotId: Schema.String, mediaId: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTypebotsTypebotIdWhatsappMediaPreviewMediaId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ typebotId: Schema.String, mediaId: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
