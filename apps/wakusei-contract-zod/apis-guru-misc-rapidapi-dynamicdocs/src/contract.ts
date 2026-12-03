import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  postTemplatesTemplateTokenCompile: oc
    .route({
      method: 'POST',
      path: '/templates/{template-token}/compile',
      tags: ['PDF Generation'],
      summary: 'Compile New Document PDF',
      description: 'Compile a PDF document from a specific template',
      successDescription: 'Document Status URL Created',
    })
    .input(
      z.object({
        'template-token': z.string().meta({ examples: ['7a582350acb835ed'] }),
        'doc-url-expires-in': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [3600] })
          .exactOptional(),
        'latex-compiler': z.enum(['pdflatex', 'lualatex']).exactOptional(),
        'latex-runs ': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(3),
          )
          .exactOptional(),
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
    .output(z.object({})),
}
