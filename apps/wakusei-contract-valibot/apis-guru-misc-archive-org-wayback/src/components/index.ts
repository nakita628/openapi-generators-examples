import * as v from 'valibot'

export const SnapshotSchema = v.partial(
  v.object({
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The HTTP status of the URL requested'),
    ),
    timestamp: v.pipe(
      v.string(),
      v.description(
        'The timestamp of the snapshot in [RFC 3339](http://xml2rfc.ietf.org/public/rfc/html/rfc3339.html) format',
      ),
    ),
    url: v.pipe(v.string(), v.description('The URL requested')),
  }),
)

export type SnapshotSchema = v.InferOutput<typeof SnapshotSchema>

export const ArchivedResultSchema = v.object({
  snapshot: SnapshotSchema,
  tag: v.optional(v.pipe(v.string(), v.description('The user-supplied tag for use in collation'))),
  timestamp: v.pipe(
    v.string(),
    v.description(
      'The _intepreted_ timestamp requested, in [RFC 3339](http://xml2rfc.ietf.org/public/rfc/html/rfc3339.html) format',
    ),
  ),
  url: v.pipe(v.string(), v.description('The URL requested')),
})

export type ArchivedResultSchema = v.InferOutput<typeof ArchivedResultSchema>

export const AvailabilityRequestSchema = v.object({
  closest: v.optional(
    v.pipe(
      v.picklist(['either', 'after', 'before']),
      v.description('The direction to find the closest snapshot to the requested timestamp'),
    ),
  ),
  tag: v.optional(v.pipe(v.string(), v.description('A user-supplied tag, used for collation'))),
  timestamp: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Timestamp requested in ISO 8601 format. The following formats are acceptable: - YYYY - YYYY-MM - YYYY-MM-DD - YYYY-MM-DDTHH:mm:SSz - YYYY-MM-DD:HH:mm+00:00\n',
      ),
    ),
  ),
  url: v.pipe(v.string(), v.description('The URL requested')),
})

export type AvailabilityRequestSchema = v.InferOutput<typeof AvailabilityRequestSchema>

export const AvailabilityRequestsSchema = v.pipe(
  v.array(AvailabilityRequestSchema),
  v.metadata({
    examples: [
      [
        { tag: '0', timestamp: '2016-04-07T19:39:18Z', url: 'http://www.entish.org' },
        { tag: '1', url: 'http://www.cnn.com/' },
        { tag: '2', timestamp: '2016-04-07T19:39:18Z', url: 'http://www.youcantfindthis.cat' },
      ],
    ],
  }),
)

export type AvailabilityRequestsSchema = v.InferOutput<typeof AvailabilityRequestsSchema>

export const AvailabilityResultsSchema = v.object({
  results: v.pipe(v.array(ArchivedResultSchema), v.description('A list of results')),
})

export type AvailabilityResultsSchema = v.InferOutput<typeof AvailabilityResultsSchema>

export const ErrorSchema = v.partial(
  v.object({ code: v.pipe(v.number(), v.integer()), message: v.string() }),
)

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>
