import { Schema } from 'effect'

export const ErrorSchema = Schema.String.annotate({
  description: 'an error message',
  jsonSchemaExamples: ['Error: html empty'],
})

export type ErrorSchema = Schema.Schema.Type<typeof ErrorSchema>

export const ResultSchema = Schema.String.annotate({ description: 'PDF document' })

export type ResultSchema = Schema.Schema.Type<typeof ResultSchema>

export const InlineResponse200Schema = Schema.Union([ErrorSchema, ResultSchema])

export type InlineResponse200Schema = Schema.Schema.Type<typeof InlineResponse200Schema>

export const PerfectpdfApiBodySchema = Schema.Struct({
  api_key: Schema.String.annotate({ description: 'api key', jsonSchemaExamples: ['abc123'] }),
  html: Schema.String.annotate({
    description: 'html/css markup',
    jsonSchemaExamples: [
      '<!doctype html><html><head><meta charset="UTF-8"><title>my title</title><script src="script.js"></script></head><body><div>My PDF</div></body></html>',
    ],
  }),
})

export type PerfectpdfApiBodySchema = Schema.Schema.Type<typeof PerfectpdfApiBodySchema>
