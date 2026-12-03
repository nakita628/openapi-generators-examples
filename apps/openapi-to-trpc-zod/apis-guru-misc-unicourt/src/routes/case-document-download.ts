import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DocumentDownloadSchema, ExceptionSchema } from '../components'

const t = initTRPC.create()

export const caseDocumentDownloadRouter = t.router({
  getCaseDocumentDownloadCaseDocumentId: t.procedure
    .input(
      z.object({
        caseDocumentId: z.string().length(18),
        isPreviewDocument: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.xor([DocumentDownloadSchema, ExceptionSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
