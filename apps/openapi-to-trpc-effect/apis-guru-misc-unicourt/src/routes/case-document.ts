import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CaseDocumentSchema } from '../components'

const t = initTRPC.create()

export const caseDocumentRouter = t.router({
  getCaseDocumentCaseDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caseDocumentId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['CDOCag3e5eba43b870'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaseDocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
