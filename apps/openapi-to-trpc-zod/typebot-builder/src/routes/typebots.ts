import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const typebotsRouter = t.router({
  getTypebotsTypebotIdResultsResultIdBlocksBlockIdFileName: t.procedure
    .input(
      z.object({
        typebotId: z.string(),
        resultId: z.string(),
        blockId: z.string(),
        fileName: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTypebotsTypebotIdWhatsappMediaMediaId: t.procedure
    .input(z.object({ typebotId: z.string(), mediaId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTypebotsTypebotIdWhatsappMediaPreviewMediaId: t.procedure
    .input(z.object({ typebotId: z.string(), mediaId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
