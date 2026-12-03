import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ReceivedDocumentCreateSchema, ReceivedDocumentSchema } from '../components'

const t = initTRPC.create()

export const receivedDocumentsRouter = t.router({
  postReceivedDocuments: t.procedure
    .input(ReceivedDocumentCreateSchema)
    .output(ReceivedDocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReceivedDocumentsGuidFormat: t.procedure
    .input(
      v.object({
        guid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        syntax: v.optional(v.picklist(['json', 'original']), 'json'),
        format: v.string(),
      }),
    )
    .output(ReceivedDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
