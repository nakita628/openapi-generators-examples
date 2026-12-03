import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CaseDocumentOrderCallbackListResponseSchema,
  CaseDocumentOrderCallbackSchema,
  CaseDocumentOrderRequestSchema,
} from '../components'

const t = initTRPC.create()

export const caseDocumentOrderRouter = t.router({
  putCaseDocumentOrder: t.procedure
    .input(CaseDocumentOrderRequestSchema)
    .output(CaseDocumentOrderCallbackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseDocumentOrderCallbacks: t.procedure
    .input(
      z.object({
        date: z.iso.datetime({ offset: true }).length(25).exactOptional(),
        status: z.enum(['IN_PROGRESS', 'COMPLETE', 'FAILURE']).exactOptional(),
        pageNumber: z.int().min(1).default(1).exactOptional(),
      }),
    )
    .output(CaseDocumentOrderCallbackListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseDocumentOrderCallbacksCaseDocumentOrderCallbackId: t.procedure
    .input(z.object({ caseDocumentOrderCallbackId: z.string().length(18) }))
    .output(CaseDocumentOrderCallbackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
