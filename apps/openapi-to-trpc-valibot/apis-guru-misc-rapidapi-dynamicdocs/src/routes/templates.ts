import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const templatesRouter = t.router({
  postTemplatesTemplateTokenCompile: t.procedure
    .input(
      v.object({
        'template-token': v.pipe(v.string(), v.metadata({ examples: ['7a582350acb835ed'] })),
        'doc-url-expires-in': v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3600] })),
        ),
        'latex-compiler': v.optional(v.picklist(['pdflatex', 'lualatex'])),
        'latex-runs ': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3))),
        'main-file-name': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['inputFile.tex'] })),
        ),
        'doc-file-name': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['brilliantDocument'] })),
        ),
      }),
    )
    .output(v.partial(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
