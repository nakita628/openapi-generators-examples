import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.object({
        'template-token': v.pipe(v.string(), v.metadata({ examples: ['7a582350acb835ed'] })),
        'doc-url-expires-in': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [3600] }),
          ),
        ),
        'latex-compiler': v.optional(v.picklist(['pdflatex', 'lualatex'])),
        'latex-runs ': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 3 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(3),
          ),
        ),
        'main-file-name': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['inputFile.tex'] })),
        ),
        'doc-file-name': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['brilliantDocument'] })),
        ),
      }),
    )
    .output(v.partial(v.object({}))),
}
