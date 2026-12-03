import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const typebotsRouter = t.router({
  getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileName: t.procedure
    .input(
      v.object({
        typebotId: v.string(),
        resultId: v.string(),
        blockId: v.string(),
        fileName: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTypebotsTypebotIdWhatsappMediaMediaId: t.procedure
    .input(v.object({ typebotId: v.string(), mediaId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTypebotsTypebotIdWhatsappMediaPreviewMediaId: t.procedure
    .input(v.object({ typebotId: v.string(), mediaId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
