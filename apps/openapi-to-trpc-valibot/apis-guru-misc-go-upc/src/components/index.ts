import * as v from 'valibot'

export const CodeSchema = v.pipe(
  v.string(),
  v.description('The standardized product code in UPC/EAN format.'),
)

export type CodeSchema = v.InferOutput<typeof CodeSchema>

export const ErrorSchema = v.object({
  code: v.optional(
    v.pipe(
      v.string(),
      v.description('The provided code.'),
      v.metadata({ examples: ['329576019311'] }),
    ),
  ),
  codeType: v.optional(
    v.pipe(v.any(), v.description('The type of code provided.'), v.metadata({ examples: [null] })),
  ),
  error: v.pipe(
    v.string(),
    v.description('A human readable error message.'),
    v.metadata({ examples: ['The provided code is not in a recognized format.'] }),
  ),
})

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>
