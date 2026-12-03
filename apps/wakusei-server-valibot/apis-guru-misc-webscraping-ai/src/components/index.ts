import * as v from 'valibot'

export const AccountSchema = v.partial(
  v.object({
    remaining_api_calls: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Remaining API calls quota'),
    ),
    remaining_concurrency: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Remaining concurrent requests'),
    ),
    resets_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Next billing cycle start time (UNIX timestamp)'),
    ),
  }),
)

export type AccountSchema = v.InferOutput<typeof AccountSchema>

export const ErrorSchema = v.partial(
  v.object({ message: v.pipe(v.string(), v.description('Error description')) }),
)

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>

export const PageErrorSchema = v.partial(
  v.object({
    status_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Response HTTP status code (403, 500, etc)'),
    ),
    status_message: v.pipe(v.string(), v.description('Response HTTP status message')),
  }),
)

export type PageErrorSchema = v.InferOutput<typeof PageErrorSchema>

export const SelectedAreasSchema = v.pipe(
  v.array(v.string()),
  v.description('Array of elements matched by selectors'),
)

export type SelectedAreasSchema = v.InferOutput<typeof SelectedAreasSchema>
