import * as z from 'zod'

export const CursorSchema = z.string().meta({ description: 'A scroll handle' })

export type CursorSchema = z.infer<typeof CursorSchema>

export const ErrorSchema = z.object({
  code: z.int32().exactOptional(),
  message: z.string().exactOptional(),
})

export type ErrorSchema = z.infer<typeof ErrorSchema>

export const FieldSchema = z.string().meta({ description: 'The name of a field' })

export type FieldSchema = z.infer<typeof FieldSchema>

export const HitSchema = z
  .object({})
  .meta({ description: 'One item returned (object of fields and values)' })

export type HitSchema = z.infer<typeof HitSchema>

export const OrganicResultSchema = z
  .object({
    count: z
      .int()
      .min(0)
      .max(10000)
      .meta({ description: 'Number of results returned' })
      .exactOptional(),
    items: z.array(HitSchema).exactOptional(),
    total: z
      .int()
      .min(0)
      .meta({ description: 'Approximate number of results meeting query' })
      .exactOptional(),
  })
  .meta({ description: 'The result of a organic search request' })

export type OrganicResultSchema = z.infer<typeof OrganicResultSchema>

export const ScrapeResultSchema = z
  .object({
    count: z
      .int()
      .min(0)
      .max(10000)
      .meta({ description: 'Number of results returned' })
      .exactOptional(),
    cursor: CursorSchema.exactOptional(),
    items: z.array(HitSchema).exactOptional(),
    previous: CursorSchema.exactOptional(),
    total: z
      .int()
      .min(0)
      .meta({ description: 'Total number of results from this cursor point' })
      .exactOptional(),
  })
  .meta({ description: 'The result of a scrape request' })

export type ScrapeResultSchema = z.infer<typeof ScrapeResultSchema>
