import { type } from 'arktype'

export const SnapshotSchema = type({
  'status?': type('number.integer').describe('The HTTP status of the URL requested'),
  'timestamp?': type('string').describe(
    'The timestamp of the snapshot in [RFC 3339](http://xml2rfc.ietf.org/public/rfc/html/rfc3339.html) format',
  ),
  'url?': type('string').describe('The URL requested'),
})

export type SnapshotSchema = typeof SnapshotSchema.infer

export const ArchivedResultSchema = type({
  snapshot: SnapshotSchema,
  'tag?': type('string').describe('The user-supplied tag for use in collation'),
  timestamp: type('string').describe(
    'The _intepreted_ timestamp requested, in [RFC 3339](http://xml2rfc.ietf.org/public/rfc/html/rfc3339.html) format',
  ),
  url: type('string').describe('The URL requested'),
})

export type ArchivedResultSchema = typeof ArchivedResultSchema.infer

export const AvailabilityRequestSchema = type({
  'closest?': type("'either' | 'after' | 'before'").describe(
    'The direction to find the closest snapshot to the requested timestamp',
  ),
  'tag?': type('string').describe('A user-supplied tag, used for collation'),
  'timestamp?': type('string').describe(
    'Timestamp requested in ISO 8601 format. The following formats are acceptable: - YYYY - YYYY-MM - YYYY-MM-DD - YYYY-MM-DDTHH:mm:SSz - YYYY-MM-DD:HH:mm+00:00\n',
  ),
  url: type('string').describe('The URL requested'),
})

export type AvailabilityRequestSchema = typeof AvailabilityRequestSchema.infer

export const AvailabilityRequestsSchema = type(AvailabilityRequestSchema).array()

export type AvailabilityRequestsSchema = typeof AvailabilityRequestsSchema.infer

export const AvailabilityResultsSchema = type({
  results: type(ArchivedResultSchema).array().describe('A list of results'),
})

export type AvailabilityResultsSchema = typeof AvailabilityResultsSchema.infer

export const ErrorSchema = type({ 'code?': 'number.integer', 'message?': 'string' })

export type ErrorSchema = typeof ErrorSchema.infer
