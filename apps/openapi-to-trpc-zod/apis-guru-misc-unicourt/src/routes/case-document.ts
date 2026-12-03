import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CaseDocumentSchema } from '../components'

const t = initTRPC.create()

export const caseDocumentRouter = t.router({
  getCaseDocumentCaseDocumentId: t.procedure
    .input(
      z.object({
        caseDocumentId: z
          .string()
          .length(18)
          .meta({ examples: ['CDOCag3e5eba43b870'] }),
      }),
    )
    .output(CaseDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
