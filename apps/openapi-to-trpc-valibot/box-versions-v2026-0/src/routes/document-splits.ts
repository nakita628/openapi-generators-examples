import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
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
    .input(v.object({ document_split_id: v.string() }))
    .output(DocumentSplitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
