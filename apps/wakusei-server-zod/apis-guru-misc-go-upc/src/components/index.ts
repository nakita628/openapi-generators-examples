import * as z from 'zod'

export const CodeSchema = z
  .string()
  .meta({ description: 'The standardized product code in UPC/EAN format.' })

export type CodeSchema = z.infer<typeof CodeSchema>

export const ErrorSchema = z.object({
  code: z
    .string()
    .meta({ description: 'The provided code.', examples: ['329576019311'] })
    .exactOptional(),
  codeType: z
    .any()
    .meta({ description: 'The type of code provided.', examples: [null] })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description: 'A human readable error message.',
      examples: ['The provided code is not in a recognized format.'],
    }),
})

export type ErrorSchema = z.infer<typeof ErrorSchema>
