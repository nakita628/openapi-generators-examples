import { type } from 'arktype'

export const AccountSchema = type({
  'remaining_api_calls?': type('number.integer').describe('Remaining API calls quota'),
  'remaining_concurrency?': type('number.integer').describe('Remaining concurrent requests'),
  'resets_at?': type('number.integer').describe('Next billing cycle start time (UNIX timestamp)'),
})

export type AccountSchema = typeof AccountSchema.infer

export const ErrorSchema = type({ 'message?': type('string').describe('Error description') })

export type ErrorSchema = typeof ErrorSchema.infer

export const PageErrorSchema = type({
  'status_code?': type('number.integer').describe('Response HTTP status code (403, 500, etc)'),
  'status_message?': type('string').describe('Response HTTP status message'),
})

export type PageErrorSchema = typeof PageErrorSchema.infer

export const SelectedAreasSchema = type('string[]').describe(
  'Array of elements matched by selectors',
)

export type SelectedAreasSchema = typeof SelectedAreasSchema.infer
