import * as z from 'zod'

export const LongSchema = z.int()

export type LongSchema = z.infer<typeof LongSchema>

export const StringSchema = z.string()

export type StringSchema = z.infer<typeof StringSchema>

export const SearchStatusSchema = z
  .object({
    timems: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'How long it took to process the request, in milliseconds.' }),
      )
      .exactOptional(),
    rid: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The encrypted resource ID for the request.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the resource id (<code>rid</code>) and the time it took to process the request (<code>timems</code>).',
  })

export type SearchStatusSchema = z.infer<typeof SearchStatusSchema>

export const FieldValueSchema = z.array(StringSchema)

export type FieldValueSchema = z.infer<typeof FieldValueSchema>

export const FieldsSchema = z.record(z.string(), FieldValueSchema)

export type FieldsSchema = z.infer<typeof FieldsSchema>

export const ExprsSchema = z.record(z.string(), StringSchema)

export type ExprsSchema = z.infer<typeof ExprsSchema>

export const HighlightsSchema = z.record(z.string(), StringSchema)

export type HighlightsSchema = z.infer<typeof HighlightsSchema>

export const HitSchema = z
  .object({
    id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The document ID of a document that matches the search request.' }),
      )
      .exactOptional(),
    fields: z
      .intersection(
        FieldsSchema,
        z
          .any()
          .meta({
            description: 'The fields returned from a document that matches the search request.',
          }),
      )
      .exactOptional(),
    exprs: z
      .intersection(
        ExprsSchema,
        z
          .any()
          .meta({
            description:
              'The expressions returned from a document that matches the search request.',
          }),
      )
      .exactOptional(),
    highlights: z
      .intersection(
        HighlightsSchema,
        z
          .any()
          .meta({
            description: 'The highlights returned from a document that matches the search request.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a document that matches the search request.' })

export type HitSchema = z.infer<typeof HitSchema>

export const HitListSchema = z.array(HitSchema)

export type HitListSchema = z.infer<typeof HitListSchema>

export const HitsSchema = z
  .object({
    found: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({ description: 'The total number of documents that match the search request.' }),
      )
      .exactOptional(),
    start: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The index of the first matching document.' }),
      )
      .exactOptional(),
    cursor: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A cursor that can be used to retrieve the next set of matching documents when you want to page through a large result set.',
          }),
      )
      .exactOptional(),
    hit: z
      .intersection(
        HitListSchema,
        z.any().meta({ description: 'A document that matches the search request.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The collection of documents that match the search request.' })

export type HitsSchema = z.infer<typeof HitsSchema>

export const BucketSchema = z
  .object({
    value: z
      .intersection(StringSchema, z.any().meta({ description: 'The facet value being counted.' }))
      .exactOptional(),
    count: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of hits that contain the facet value in the specified facet field.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A container for facet information. ' })

export type BucketSchema = z.infer<typeof BucketSchema>

export const BucketListSchema = z.array(BucketSchema)

export type BucketListSchema = z.infer<typeof BucketListSchema>

export const BucketInfoSchema = z
  .object({
    buckets: z
      .intersection(
        BucketListSchema,
        z.any().meta({ description: 'A list of the calculated facet values and counts.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A container for the calculated facet values and counts.' })

export type BucketInfoSchema = z.infer<typeof BucketInfoSchema>

export const FacetsSchema = z.record(z.string(), BucketInfoSchema)

export type FacetsSchema = z.infer<typeof FacetsSchema>

export const DoubleSchema = z.number()

export type DoubleSchema = z.infer<typeof DoubleSchema>

export const FieldStatsSchema = z
  .object({
    min: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The minimum value found in the specified field in the result set.</p> <p>If the field is numeric (<code>int</code>, <code>int-array</code>, <code>double</code>, or <code>double-array</code>), <code>min</code> is the string representation of a double-precision 64-bit floating point value. If the field is <code>date</code> or <code>date-array</code>, <code>min</code> is the string representation of a date with the format specified in <a href="http://tools.ietf.org/html/rfc3339">IETF RFC3339</a>: yyyy-mm-ddTHH:mm:ss.SSSZ.</p>',
          }),
      )
      .exactOptional(),
    max: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum value found in the specified field in the result set.</p> <p>If the field is numeric (<code>int</code>, <code>int-array</code>, <code>double</code>, or <code>double-array</code>), <code>max</code> is the string representation of a double-precision 64-bit floating point value. If the field is <code>date</code> or <code>date-array</code>, <code>max</code> is the string representation of a date with the format specified in <a href="http://tools.ietf.org/html/rfc3339">IETF RFC3339</a>: yyyy-mm-ddTHH:mm:ss.SSSZ.</p>',
          }),
      )
      .exactOptional(),
    count: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of documents that contain a value in the specified field in the result set.',
          }),
      )
      .exactOptional(),
    missing: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of documents that do not contain a value in the specified field in the result set.',
          }),
      )
      .exactOptional(),
    sum: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The sum of the field values across the documents in the result set. <code>null</code> for date fields.',
          }),
      )
      .exactOptional(),
    sumOfSquares: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The sum of all field values in the result set squared.' }),
      )
      .exactOptional(),
    mean: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The average of the values found in the specified field in the result set.</p> <p>If the field is numeric (<code>int</code>, <code>int-array</code>, <code>double</code>, or <code>double-array</code>), <code>mean</code> is the string representation of a double-precision 64-bit floating point value. If the field is <code>date</code> or <code>date-array</code>, <code>mean</code> is the string representation of a date with the format specified in <a href="http://tools.ietf.org/html/rfc3339">IETF RFC3339</a>: yyyy-mm-ddTHH:mm:ss.SSSZ.</p>',
          }),
      )
      .exactOptional(),
    stddev: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The standard deviation of the values in the specified field in the result set.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The statistics for a field calculated in the request.' })

export type FieldStatsSchema = z.infer<typeof FieldStatsSchema>

export const StatsSchema = z
  .record(z.string(), FieldStatsSchema)
  .meta({ description: 'The statistics calculated in the request.' })

export type StatsSchema = z.infer<typeof StatsSchema>

export const SearchResponseSchema = z
  .object({
    status: z
      .intersection(
        SearchStatusSchema,
        z.any().meta({ description: 'The status information returned for the search request.' }),
      )
      .exactOptional(),
    hits: z
      .intersection(
        HitsSchema,
        z.any().meta({ description: 'The documents that match the search criteria.' }),
      )
      .exactOptional(),
    facets: z
      .intersection(FacetsSchema, z.any().meta({ description: 'The requested facet information.' }))
      .exactOptional(),
    stats: z
      .intersection(
        StatsSchema,
        z.any().meta({ description: 'The requested field statistics information.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The result of a <code>Search</code> request. Contains the documents that match the specified search criteria and any requested fields, highlights, and facet information.',
  })

export type SearchResponseSchema = z.infer<typeof SearchResponseSchema>

export const SearchExceptionSchema = z
  .object({
    message: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A description of the error returned by the search service.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about any problems encountered while processing a search request.',
  })

export type SearchExceptionSchema = z.infer<typeof SearchExceptionSchema>

export const SuggestStatusSchema = z
  .object({
    timems: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'How long it took to process the request, in milliseconds.' }),
      )
      .exactOptional(),
    rid: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The encrypted resource ID for the request.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the resource id (<code>rid</code>) and the time it took to process the request (<code>timems</code>).',
  })

export type SuggestStatusSchema = z.infer<typeof SuggestStatusSchema>

export const SuggestionMatchSchema = z
  .object({
    suggestion: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The string that matches the query string specified in the <code>SuggestRequest</code>. ',
          }),
      )
      .exactOptional(),
    score: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The relevance score of a suggested match.' }),
      )
      .exactOptional(),
    id: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The document ID of the suggested document.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An autocomplete suggestion that matches the query string specified in a <code>SuggestRequest</code>. ',
  })

export type SuggestionMatchSchema = z.infer<typeof SuggestionMatchSchema>

export const SuggestionsSchema = z.array(SuggestionMatchSchema)

export type SuggestionsSchema = z.infer<typeof SuggestionsSchema>

export const SuggestModelSchema = z
  .object({
    query: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The query string specified in the suggest request.' }),
      )
      .exactOptional(),
    found: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description: 'The number of documents that were found to match the query string.',
          }),
      )
      .exactOptional(),
    suggestions: z
      .intersection(
        SuggestionsSchema,
        z.any().meta({ description: 'The documents that match the query string.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Container for the suggestion information returned in a <code>SuggestResponse</code>.',
  })

export type SuggestModelSchema = z.infer<typeof SuggestModelSchema>

export const SuggestResponseSchema = z
  .object({
    status: z
      .intersection(
        SuggestStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of a <code>SuggestRequest</code>. Contains the resource ID (<code>rid</code>) and how long it took to process the request (<code>timems</code>).',
          }),
      )
      .exactOptional(),
    suggest: z
      .intersection(
        SuggestModelSchema,
        z.any().meta({ description: 'Container for the matching search suggestion information.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to a <code>Suggest</code> request.' })

export type SuggestResponseSchema = z.infer<typeof SuggestResponseSchema>

export const AddsSchema = z.int()

export type AddsSchema = z.infer<typeof AddsSchema>

export const DeletesSchema = z.int()

export type DeletesSchema = z.infer<typeof DeletesSchema>

export const DocumentServiceWarningSchema = z
  .object({
    message: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The description for a warning returned by the document service.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A warning returned by the document service when an issue is discovered while processing an upload request.',
  })

export type DocumentServiceWarningSchema = z.infer<typeof DocumentServiceWarningSchema>

export const DocumentServiceWarningsSchema = z.array(DocumentServiceWarningSchema)

export type DocumentServiceWarningsSchema = z.infer<typeof DocumentServiceWarningsSchema>

export const UploadDocumentsResponseSchema = z
  .object({
    status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status of an <code>UploadDocumentsRequest</code>.' }),
      )
      .exactOptional(),
    adds: z
      .intersection(
        AddsSchema,
        z
          .any()
          .meta({ description: 'The number of documents that were added to the search domain.' }),
      )
      .exactOptional(),
    deletes: z
      .intersection(
        DeletesSchema,
        z
          .any()
          .meta({
            description: 'The number of documents that were deleted from the search domain.',
          }),
      )
      .exactOptional(),
    warnings: z
      .intersection(
        DocumentServiceWarningsSchema,
        z
          .any()
          .meta({
            description:
              'Any warnings returned by the document service about the documents being uploaded.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the response to an <code>UploadDocuments</code> request.' })

export type UploadDocumentsResponseSchema = z.infer<typeof UploadDocumentsResponseSchema>

export const DocumentServiceExceptionSchema = z
  .object({
    status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The return status of a document upload request, <code>error</code> or <code>success</code>.',
          }),
      )
      .exactOptional(),
    message: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The description of the errors returned by the document service.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about any problems encountered while processing an upload request.',
  })

export type DocumentServiceExceptionSchema = z.infer<typeof DocumentServiceExceptionSchema>

export const BlobSchema = z.string()

export type BlobSchema = z.infer<typeof BlobSchema>

export const ContentTypeSchema = z.enum(['application/json', 'application/xml'])

export type ContentTypeSchema = z.infer<typeof ContentTypeSchema>

export const CursorSchema = z.string()

export type CursorSchema = z.infer<typeof CursorSchema>

export const ExprSchema = z.string()

export type ExprSchema = z.infer<typeof ExprSchema>

export const FacetSchema = z.string()

export type FacetSchema = z.infer<typeof FacetSchema>

export const FilterQuerySchema = z.string()

export type FilterQuerySchema = z.infer<typeof FilterQuerySchema>

export const HighlightSchema = z.string()

export type HighlightSchema = z.infer<typeof HighlightSchema>

export const PartialSchema = z.boolean()

export type PartialSchema = z.infer<typeof PartialSchema>

export const QuerySchema = z.string()

export type QuerySchema = z.infer<typeof QuerySchema>

export const QueryOptionsSchema = z.string()

export type QueryOptionsSchema = z.infer<typeof QueryOptionsSchema>

export const QueryParserSchema = z.enum(['simple', 'structured', 'lucene', 'dismax'])

export type QueryParserSchema = z.infer<typeof QueryParserSchema>

export const ReturnSchema = z.string()

export type ReturnSchema = z.infer<typeof ReturnSchema>

export const SizeSchema = z.int()

export type SizeSchema = z.infer<typeof SizeSchema>

export const SortSchema = z.string()

export type SortSchema = z.infer<typeof SortSchema>

export const StartSchema = z.int()

export type StartSchema = z.infer<typeof StartSchema>

export const StatSchema = z.string()

export type StatSchema = z.infer<typeof StatSchema>

export const SearchRequestSchema = z
  .object({})
  .meta({ description: 'Container for the parameters to the <code>Search</code> request.' })

export type SearchRequestSchema = z.infer<typeof SearchRequestSchema>

export const SuggesterSchema = z.string()

export type SuggesterSchema = z.infer<typeof SuggesterSchema>

export const SuggestionsSizeSchema = z.int()

export type SuggestionsSizeSchema = z.infer<typeof SuggestionsSizeSchema>

export const SuggestRequestSchema = z
  .object({})
  .meta({ description: 'Container for the parameters to the <code>Suggest</code> request.' })

export type SuggestRequestSchema = z.infer<typeof SuggestRequestSchema>

export const UploadDocumentsRequestSchema = z
  .object({
    documents: z.intersection(
      BlobSchema,
      z.any().meta({ description: 'A batch of documents formatted in JSON or HTML.' }),
    ),
  })
  .meta({
    description: 'Container for the parameters to the <code>UploadDocuments</code> request.',
  })

export type UploadDocumentsRequestSchema = z.infer<typeof UploadDocumentsRequestSchema>
