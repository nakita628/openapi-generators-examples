import * as v from 'valibot'

export const CursorSchema = v.pipe(v.string(), v.description('A scroll handle'))

export type CursorSchema = v.InferOutput<typeof CursorSchema>

export const ErrorSchema = v.partial(
  v.object({
    code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    message: v.string(),
  }),
)

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>

export const FieldSchema = v.pipe(v.string(), v.description('The name of a field'))

export type FieldSchema = v.InferOutput<typeof FieldSchema>

export const HitSchema = v.pipe(
  v.object({}),
  v.description('One item returned (object of fields and values)'),
)

export type HitSchema = v.InferOutput<typeof HitSchema>

export const OrganicResultSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)),
        v.description('Number of results returned'),
      ),
      items: v.array(HitSchema),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Approximate number of results meeting query'),
      ),
    }),
  ),
  v.description('The result of a organic search request'),
)

export type OrganicResultSchema = v.InferOutput<typeof OrganicResultSchema>

export const ScrapeResultSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)),
        v.description('Number of results returned'),
      ),
      cursor: CursorSchema,
      items: v.array(HitSchema),
      previous: CursorSchema,
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Total number of results from this cursor point'),
      ),
    }),
  ),
  v.description('The result of a scrape request'),
)

export type ScrapeResultSchema = v.InferOutput<typeof ScrapeResultSchema>
