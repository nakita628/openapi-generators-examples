import { os } from '@orpc/server'
import { type } from 'arktype'

export const postTemplatesTemplateTokenCompile = os
  .route({
    method: 'POST',
    path: '/templates/{template-token}/compile',
    tags: ['PDF Generation'],
    summary: 'Compile New Document PDF',
    description: 'Compile a PDF document from a specific template',
    successDescription: 'Document Status URL Created',
  })
  .input(
    type({
      'template-token': type('string'),
      'doc-url-expires-in?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'latex-compiler?': type("'pdflatex' | 'lualatex'"),
      'latex-runs ?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 3'),
      'main-file-name?': type('string'),
      'doc-file-name?': type('string'),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
