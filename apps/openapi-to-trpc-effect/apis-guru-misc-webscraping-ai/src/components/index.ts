import { Schema } from 'effect'

export const AccountSchema = Schema.Struct({
  remaining_api_calls: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Remaining API calls quota' }),
  ),
  remaining_concurrency: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Remaining concurrent requests' }),
  ),
  resets_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Next billing cycle start time (UNIX timestamp)',
    }),
  ),
})

export type AccountSchema = Schema.Schema.Type<typeof AccountSchema>

export const ErrorSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Error description' })),
})

export type ErrorSchema = Schema.Schema.Type<typeof ErrorSchema>

export const PageErrorSchema = Schema.Struct({
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Response HTTP status code (403, 500, etc)',
    }),
  ),
  status_message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Response HTTP status message' }),
  ),
})

export type PageErrorSchema = Schema.Schema.Type<typeof PageErrorSchema>

export const SelectedAreasSchema = Schema.Array(Schema.String).annotate({
  description: 'Array of elements matched by selectors',
})

export type SelectedAreasSchema = Schema.Schema.Type<typeof SelectedAreasSchema>
