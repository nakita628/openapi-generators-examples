import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetUploadedDocumentsRequestSchema,
  GetUploadedDocumentsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const getUploadedDocumentsRouter = t.router({
  postGetUploadedDocuments: t.procedure
    .input(GetUploadedDocumentsRequestSchema)
    .output(GetUploadedDocumentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
