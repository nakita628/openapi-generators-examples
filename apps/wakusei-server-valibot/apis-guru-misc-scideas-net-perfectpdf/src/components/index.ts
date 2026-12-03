import * as v from 'valibot'

export const ErrorSchema = v.pipe(
  v.string(),
  v.description('an error message'),
  v.metadata({ examples: ['Error: html empty'] }),
)

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>

export const ResultSchema = v.pipe(v.string(), v.description('PDF document'))

export type ResultSchema = v.InferOutput<typeof ResultSchema>

export const InlineResponse200Schema = v.union([ErrorSchema, ResultSchema])

export type InlineResponse200Schema = v.InferOutput<typeof InlineResponse200Schema>

export const PerfectpdfApiBodySchema = v.object({
  api_key: v.pipe(v.string(), v.description('api key'), v.metadata({ examples: ['abc123'] })),
  html: v.pipe(
    v.string(),
    v.description('html/css markup'),
    v.metadata({
      examples: [
        '<!doctype html><html><head><meta charset="UTF-8"><title>my title</title><script src="script.js"></script></head><body><div>My PDF</div></body></html>',
      ],
    }),
  ),
})

export type PerfectpdfApiBodySchema = v.InferOutput<typeof PerfectpdfApiBodySchema>
