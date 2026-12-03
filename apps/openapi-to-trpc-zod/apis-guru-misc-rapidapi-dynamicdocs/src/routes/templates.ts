import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const templatesRouter = t.router({
  postTemplatesTemplateTokenCompile: t.procedure
    .input(
      z.object({
        'template-token': z.string().meta({ examples: ['7a582350acb835ed'] }),
        'doc-url-expires-in': z
          .int()
          .meta({ examples: [3600] })
          .exactOptional(),
        'latex-compiler': z.enum(['pdflatex', 'lualatex']).exactOptional(),
        'latex-runs ': z.int().min(1).max(3).exactOptional(),
        'main-file-name': z
          .string()
          .meta({ examples: ['inputFile.tex'] })
          .exactOptional(),
        'doc-file-name': z
          .string()
          .meta({ examples: ['brilliantDocument'] })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
