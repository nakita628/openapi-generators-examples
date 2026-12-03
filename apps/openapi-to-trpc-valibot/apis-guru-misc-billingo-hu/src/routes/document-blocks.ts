import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DocumentBlockListSchema } from '../components'

const t = initTRPC.create()

export const documentBlocksRouter = t.router({
  getDocumentBlocks: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
      }),
    )
    .output(DocumentBlockListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
