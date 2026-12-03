import * as z from 'zod'

export const AccountSchema = z.object({
  remaining_api_calls: z.int().meta({ description: 'Remaining API calls quota' }).exactOptional(),
  remaining_concurrency: z
    .int()
    .meta({ description: 'Remaining concurrent requests' })
    .exactOptional(),
  resets_at: z
    .int()
    .meta({ description: 'Next billing cycle start time (UNIX timestamp)' })
    .exactOptional(),
})

export type AccountSchema = z.infer<typeof AccountSchema>

export const ErrorSchema = z.object({
  message: z.string().meta({ description: 'Error description' }).exactOptional(),
})

export type ErrorSchema = z.infer<typeof ErrorSchema>

export const PageErrorSchema = z.object({
  status_code: z
    .int()
    .meta({ description: 'Response HTTP status code (403, 500, etc)' })
    .exactOptional(),
  status_message: z.string().meta({ description: 'Response HTTP status message' }).exactOptional(),
})

export type PageErrorSchema = z.infer<typeof PageErrorSchema>

export const SelectedAreasSchema = z
  .array(z.string())
  .meta({ description: 'Array of elements matched by selectors' })

export type SelectedAreasSchema = z.infer<typeof SelectedAreasSchema>
