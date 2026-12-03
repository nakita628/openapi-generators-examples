import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CaseDocumentSchema } from '../components'

const t = initTRPC.create()

export const caseDocumentRouter = t.router({
  getCaseDocumentCaseDocumentId: t.procedure
    .input(
      v.object({
        caseDocumentId: v.pipe(
          v.pipe(v.string(), v.codePoints(18)),
          v.metadata({ examples: ['CDOCag3e5eba43b870'] }),
        ),
      }),
    )
    .output(CaseDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
