import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const templatesRouter = t.router({
  postTemplatesTemplateTokenCompile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'template-token': Schema.String.annotate({ jsonSchemaExamples: ['7a582350acb835ed'] }),
          'doc-url-expires-in': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3600] }),
          ),
          'latex-compiler': Schema.optionalKey(Schema.Literals(['pdflatex', 'lualatex'])),
          'latex-runs ': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(3),
            ),
          ),
          'main-file-name': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['inputFile.tex'] }),
          ),
          'doc-file-name': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['brilliantDocument'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
