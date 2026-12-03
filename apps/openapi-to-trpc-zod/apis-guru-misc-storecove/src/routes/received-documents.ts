import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        guid: z.uuid(),
        syntax: z.enum(['json', 'original']).default('json'),
        format: z.string(),
      }),
    )
    .output(ReceivedDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
