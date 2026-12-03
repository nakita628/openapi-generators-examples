import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DocumentBlockListSchema } from '../components'

const t = initTRPC.create()

export const documentBlocksRouter = t.router({
  getDocumentBlocks: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        per_page: z.int().min(1).max(100).default(25).exactOptional(),
      }),
    )
    .output(DocumentBlockListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
