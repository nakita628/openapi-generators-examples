import { type } from 'arktype'

export const ErrorSchema = type('string').describe('an error message')

export type ErrorSchema = typeof ErrorSchema.infer

export const ResultSchema = type('string').describe('PDF document')

export type ResultSchema = typeof ResultSchema.infer

export const InlineResponse200Schema = type(ErrorSchema).or(ResultSchema)

export type InlineResponse200Schema = typeof InlineResponse200Schema.infer

export const PerfectpdfApiBodySchema = type({
  api_key: type('string').describe('api key'),
  html: type('string').describe('html/css markup'),
})

export type PerfectpdfApiBodySchema = typeof PerfectpdfApiBodySchema.infer
