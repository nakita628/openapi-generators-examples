import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DocumentSplitCreateRequestSchema,
  DocumentSplitCreateResponseSchema,
  DocumentSplitSchema,
  DocumentSplitsSchema,
} from '../components'

const t = initTRPC.create()

export const documentSplitsRouter = t.router({
  getDocumentSplits: t.procedure
    .input(
      z.object({
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(DocumentSplitsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDocumentSplits: t.procedure
    .input(DocumentSplitCreateRequestSchema)
    .output(DocumentSplitCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocumentSplitsDocumentSplitId: t.procedure
    .input(z.object({ document_split_id: z.string() }))
    .output(DocumentSplitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
