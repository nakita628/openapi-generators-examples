import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DocumentDownloadSchema, ExceptionSchema } from '../components'

const t = initTRPC.create()

export const caseDocumentDownloadRouter = t.router({
  getCaseDocumentDownloadCaseDocumentId: t.procedure
    .input(
      v.object({
        caseDocumentId: v.pipe(v.string(), v.codePoints(18)),
        isPreviewDocument: v.optional(v.boolean(), false),
      }),
    )
    .output(v.union([DocumentDownloadSchema, ExceptionSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
