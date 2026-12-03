import * as z from 'zod'

export const SnapshotSchema = z.object({
  status: z.int().meta({ description: 'The HTTP status of the URL requested' }).exactOptional(),
  timestamp: z
    .string()
    .meta({
      description:
        'The timestamp of the snapshot in [RFC 3339](http://xml2rfc.ietf.org/public/rfc/html/rfc3339.html) format',
    })
    .exactOptional(),
  url: z.string().meta({ description: 'The URL requested' }).exactOptional(),
})

export type SnapshotSchema = z.infer<typeof SnapshotSchema>

export const ArchivedResultSchema = z.object({
  snapshot: SnapshotSchema,
  tag: z
    .string()
    .meta({ description: 'The user-supplied tag for use in collation' })
    .exactOptional(),
  timestamp: z
    .string()
    .meta({
      description:
        'The _intepreted_ timestamp requested, in [RFC 3339](http://xml2rfc.ietf.org/public/rfc/html/rfc3339.html) format',
    }),
  url: z.string().meta({ description: 'The URL requested' }),
})

export type ArchivedResultSchema = z.infer<typeof ArchivedResultSchema>

export const AvailabilityRequestSchema = z.object({
  closest: z
    .enum(['either', 'after', 'before'])
    .meta({ description: 'The direction to find the closest snapshot to the requested timestamp' })
    .exactOptional(),
  tag: z.string().meta({ description: 'A user-supplied tag, used for collation' }).exactOptional(),
  timestamp: z
    .string()
    .meta({
      description:
        'Timestamp requested in ISO 8601 format. The following formats are acceptable: - YYYY - YYYY-MM - YYYY-MM-DD - YYYY-MM-DDTHH:mm:SSz - YYYY-MM-DD:HH:mm+00:00\n',
    })
    .exactOptional(),
  url: z.string().meta({ description: 'The URL requested' }),
})

export type AvailabilityRequestSchema = z.infer<typeof AvailabilityRequestSchema>

export const AvailabilityRequestsSchema = z.array(AvailabilityRequestSchema).meta({
  examples: [
    [
      { tag: '0', timestamp: '2016-04-07T19:39:18Z', url: 'http://www.entish.org' },
      { tag: '1', url: 'http://www.cnn.com/' },
      { tag: '2', timestamp: '2016-04-07T19:39:18Z', url: 'http://www.youcantfindthis.cat' },
    ],
  ],
})

export type AvailabilityRequestsSchema = z.infer<typeof AvailabilityRequestsSchema>

export const AvailabilityResultsSchema = z.object({
  results: z.array(ArchivedResultSchema).meta({ description: 'A list of results' }),
})

export type AvailabilityResultsSchema = z.infer<typeof AvailabilityResultsSchema>

export const ErrorSchema = z.object({
  code: z.int().exactOptional(),
  message: z.string().exactOptional(),
})

export type ErrorSchema = z.infer<typeof ErrorSchema>
