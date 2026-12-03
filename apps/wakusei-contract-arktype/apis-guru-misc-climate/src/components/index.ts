import { type } from 'arktype'

export const ApplicationActivitySummarySchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time the application activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  ),
  endTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start time of the application activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  ),
  fieldIds: type('string[]').describe('Array of field ids associated the application activity.'),
  id: type('string.uuid').describe('The id of an application activity.'),
  length: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The size in bytes of the raw application activity file.'),
  startTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start time of the application activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time the application activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  ),
})

export type ApplicationActivitySummarySchema = typeof ApplicationActivitySummarySchema.infer

export const ApplicationActivitiesSchema = type({
  results: type(ApplicationActivitySummarySchema).array(),
}).describe('A batch of application activities')

export type ApplicationActivitiesSchema = typeof ApplicationActivitiesSchema.infer

export const BinaryDataSchema = type('File').describe('Binary contents')

export type BinaryDataSchema = typeof BinaryDataSchema.infer

export const ApplicationActivityContentsSchema = type({ body: BinaryDataSchema })

export type ApplicationActivityContentsSchema = typeof ApplicationActivityContentsSchema.infer

export const AreaSchema = type({
  q: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  u: 'string',
}).describe('Area with units. Units are always "hectare".')

export type AreaSchema = typeof AreaSchema.infer

export const BinarySchema = type('File')

export type BinarySchema = typeof BinarySchema.infer

export const GeometrySchema = type({
  coordinates: 'string[]',
  type: "'Point' | 'Polygon' | 'MultiPolygon'",
}).describe('GeoJSON')

export type GeometrySchema = typeof GeometrySchema.infer

export const PointSchema = type({
  coordinates: type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).array(),
  type: 'string',
})

export type PointSchema = typeof PointSchema.infer

export const BoundaryPropertiesSchema = type({ area: AreaSchema, centroid: PointSchema }).describe(
  'Properties map.',
)

export type BoundaryPropertiesSchema = typeof BoundaryPropertiesSchema.infer

export const BoundarySchema = type({
  geometry: GeometrySchema,
  id: 'string.uuid',
  properties: BoundaryPropertiesSchema,
  type: "'Feature'",
}).describe('Arbitrary boundary.  GeoJSON Feature.')

export type BoundarySchema = typeof BoundarySchema.infer

export const BoundariesSchema = type({
  features: type(BoundarySchema).array(),
  type: "'FeatureCollection'",
}).describe('A batch of boundary results')

export type BoundariesSchema = typeof BoundariesSchema.infer

export const BoundariesQuerySchema = type({
  ids: type(type('string.uuid').describe('Unique identifier for the boundary.')).array(),
})

export type BoundariesQuerySchema = typeof BoundariesQuerySchema.infer

export const BoundaryUploadSchema = type({ geometry: GeometrySchema }).describe(
  'Arbitrary boundary in a geometry map',
)

export type BoundaryUploadSchema = typeof BoundaryUploadSchema.infer

export const CreatedExportSchema = type({
  id: type('string.uuid').describe('Unique identifier for the export.'),
})

export type CreatedExportSchema = typeof CreatedExportSchema.infer

export const CreatedUploadSchema = type('string.uuid').describe(
  'Successfully created upload request',
)

export type CreatedUploadSchema = typeof CreatedUploadSchema.infer

export const EmptySchema = type({})

export type EmptySchema = typeof EmptySchema.infer

export const ErrorSchema = type({
  'error?': type({
    code: 'string',
    id: 'string.uuid',
    message: type('string').describe('Description of the error encountered.'),
  }),
})

export type ErrorSchema = typeof ErrorSchema.infer

export const ExportSchema = type({
  contentType: type(
    "'application/vnd.climate.acrsi.geojson' | 'application/vnd.climate.harvest.geojson'",
  ).describe(
    'Content type representing data being exported (e.g. application/vnd.climate.acrsi.geojson).',
  ),
  'definition?': type({}).describe(
    "Additional specifications for a client's data export request, dependent on the content type.",
  ),
}).describe('Client request to export data from a user.')

export type ExportSchema = typeof ExportSchema.infer

export const ExportContentsSchema = type({ body: BinaryDataSchema })

export type ExportContentsSchema = typeof ExportContentsSchema.infer

export const ExportStatusSchema = type({
  'checksum?': type('string').describe("Base64 encoded MD5 hash of the export's contents."),
  'error?': type('string').describe('Message indicating reason for validation failure.'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("Size of the export's contents in bytes."),
  status: type("'PROCESSING' | 'INVALID' | 'EXPIRED' | 'COMPLETED' | 'NO_DATA'").describe(
    'Current status of the export request:\n  * `PROCESSING` - Export request has been received by Climate and is being processed.\n  * `INVALID` - Export request has failed validity check.\n  * `EXPIRED` - Export contents have expired, and are no longer available for retrieval.\n  * `COMPLETED` - The export request has been successfully processed, and its contents are available for retrieval.\n  * `NO_DATA` - The export request completed successfully but generated no data.\n',
  ),
  'xNextToken?': type('string').describe(
    "Token which may be used when executing an identical export in\nthe future, but which only wants export data which was not\npreviously exported.\nAssume a given field export request matches 12 fields today. And\ntomorrow it matches 15 fields. By passing the xNextToken in the\ndefinition section of tomorrow's field export request, only the\n3 additional fields would be exported. Note, all other parameters\npassed in the definition section must be identical to the original\nrequest.\n",
  ),
})

export type ExportStatusSchema = typeof ExportStatusSchema.infer

export const FarmOrganizationSchema = type({
  id: type('string.uuid').describe('Unique identifier for a farm organization.'),
  name: type('string').describe('Name of the farm organization.'),
  type: type("'farm'").describe('Type of the farm organization.'),
}).describe('Logical representation of a farm organization with a name and type.')

export type FarmOrganizationSchema = typeof FarmOrganizationSchema.infer

export const ParentSchema = type({
  id: type('string.uuid').describe('Unique identifier for the parent of a farm organization.'),
  type: type("'farm'").describe('Type of the parent of a farm organization.'),
}).describe('A minimal set of attributes regarding the parent of a farm organization.')

export type ParentSchema = typeof ParentSchema.infer

export const FieldSchema = type({
  boundaryId: type('string.uuid').describe("Unique identifier for the current Field's Boundary."),
  id: type('string.uuid').describe('Unique identifier for a Field.'),
  name: type('string').describe('Name of the Field.'),
  parent: ParentSchema,
  resourceOwnerId: type('string.uuid').describe(
    'Unique identifier of the resource owner that owns the Field.',
  ),
}).describe(
  'Logical representation of a Field with a name.  Spatial attributes of the Field are provided in the Boundary.',
)

export type FieldSchema = typeof FieldSchema.infer

export const FieldsSchema = type({ results: type(FieldSchema).array() }).describe(
  'A batch of field results',
)

export type FieldsSchema = typeof FieldsSchema.infer

export const HarvestActivitySummarySchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time the harvest activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  ),
  endTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start time of the harvest activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  ),
  fieldIds: type('string[]').describe('Array of field ids associated the harvest activity.'),
  id: type('string.uuid').describe('The id of a harvest activity.'),
  length: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The size in bytes of the raw harvest activity file.'),
  startTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start time of the harvest activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time the harvest activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  ),
})

export type HarvestActivitySummarySchema = typeof HarvestActivitySummarySchema.infer

export const HarvestActivitiesSchema = type({
  results: type(HarvestActivitySummarySchema).array(),
}).describe('A batch of harvest activities')

export type HarvestActivitiesSchema = typeof HarvestActivitiesSchema.infer

export const HarvestActivityContentsSchema = type({ body: BinaryDataSchema })

export type HarvestActivityContentsSchema = typeof HarvestActivityContentsSchema.infer

export const MetadataSchema = type('unknown')

export type MetadataSchema = typeof MetadataSchema.infer

export const OperationSchema = type({
  id: type('string.uuid').describe('Unique identifier for the operation.'),
  name: type('string').describe('Name of the operation.'),
  resourceOwnerId: type('string.uuid').describe(
    'Unique identifier of the resource owner that owns the Operation.',
  ),
}).describe('Logical representation of an operation with a name and resource owner.')

export type OperationSchema = typeof OperationSchema.infer

export const OperationsSchema = type({ results: type(OperationSchema).array() }).describe(
  'A batch of operation results.',
)

export type OperationsSchema = typeof OperationsSchema.infer

export const PlantingActivitySummarySchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time the planting activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  ),
  endTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start time of the planting activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  ),
  fieldIds: type('string[]').describe('Array of field ids associated the planting activity.'),
  id: type('string.uuid').describe('The id of a planting activity.'),
  length: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The size in bytes of the raw planting activity file.'),
  startTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start time of the planting activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time the planting activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  ),
})

export type PlantingActivitySummarySchema = typeof PlantingActivitySummarySchema.infer

export const PlantingActivitiesSchema = type({
  results: type(PlantingActivitySummarySchema).array(),
}).describe('A batch of planting activities')

export type PlantingActivitiesSchema = typeof PlantingActivitiesSchema.infer

export const PlantingActivityContentsSchema = type({ body: BinaryDataSchema })

export type PlantingActivityContentsSchema = typeof PlantingActivityContentsSchema.infer

export const ResourceOwnerSchema = type({ email: 'string', id: 'string.uuid', name: 'string' })

export type ResourceOwnerSchema = typeof ResourceOwnerSchema.infer

export const ScoutingTagSchema = type({ code: 'string' })

export type ScoutingTagSchema = typeof ScoutingTagSchema.infer

export const ScoutingObservationSchema = type({
  endTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  ),
  fieldIds: type('string[]').describe('Array of field ids associated with this observation.'),
  id: type('string.uuid').describe('The id of a scouting observation.'),
  location: GeometrySchema.describe('Where the scouting observation occurred.  GeoJson in WGS84.'),
  locationDisplayColor: type(
    "'#307af7' | '#38d753' | '#b037e4' | '#ef3e3e' | '#f7ec41' | '#ff8439' | '#808080'",
  ).describe(
    'Color of scouting pin assigned in the Climate FieldView app.\nLimited in the Ux to a set of RGB values.\n* #307af7\n* #38d753\n* #b037e4\n* #ef3e3e\n* #f7ec41\n* #ff8439\n* #808080\n',
  ),
  note: type('string').describe(
    'The text of the scouting observation. Maximum of 4000 characters.',
  ),
  startTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  ),
  status: type("'ACTIVE' | 'DELETED'").describe(
    'The status of the scouting observation For example : ACTIVE, DELETED',
  ),
  tags: type(ScoutingTagSchema)
    .array()
    .describe(
      'For example, ROCK_STONE, PONDING_WET, HAIL Maximum 20 tags allowed, 40 characters per tag.',
    ),
  timespan: type("'PERMANENT' | 'SEASONAL'").describe('Permanent or seasonal'),
  title: type('string').describe(
    'The title or summary of the scouting observation. 40 Characters long, no emojis, and leading and trailing whitespace will be trimmed.',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time the scouting observation or any of its attachments was last updated.Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  ),
})

export type ScoutingObservationSchema = typeof ScoutingObservationSchema.infer

export const ScoutingObservationAttachmentSchema = type({
  contentType: type('string').describe('The content type of the attachment, e.g. image/png.'),
  id: type('string.uuid').describe('id of the attachment'),
  length: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of bytes in the attachment.'),
  status: type("'ACTIVE' | 'DELETED'").describe(
    'The status of the attachment. For example : ACTIVE, DELETED',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time the attachment was last updated.\nTime in ISO 8601 format with UTC timezone, 3 fractional seconds.\n(https://tools.ietf.org/html/rfc3339)\n',
  ),
})

export type ScoutingObservationAttachmentSchema = typeof ScoutingObservationAttachmentSchema.infer

export const ScoutingObservationAttachmentContentsSchema = type({ body: BinaryDataSchema })

export type ScoutingObservationAttachmentContentsSchema =
  typeof ScoutingObservationAttachmentContentsSchema.infer

export const ScoutingObservationAttachmentsSchema = type({
  results: type(ScoutingObservationAttachmentSchema).array(),
}).describe('A batch of scouting attachments')

export type ScoutingObservationAttachmentsSchema = typeof ScoutingObservationAttachmentsSchema.infer

export const ScoutingObservationSummarySchema = type({
  endTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  ),
  id: type('string.uuid').describe('The id of a scouting observation.'),
  startTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The time the scouting observation or any of its attachments was last updated.Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
  ),
})

export type ScoutingObservationSummarySchema = typeof ScoutingObservationSummarySchema.infer

export const ScoutingObservationsSchema = type({
  results: type(ScoutingObservationSummarySchema).array(),
}).describe('A batch of scouting observations')

export type ScoutingObservationsSchema = typeof ScoutingObservationsSchema.infer

export const UploadSchema = type({
  contentType: type
    .enumerated(
      'image/vnd.climate.thermal.geotiff',
      'image/vnd.climate.ndvi.geotiff',
      'image/vnd.climate.rgb.geotiff',
      'image/vnd.climate.rgb-nir.geotiff',
      'image/vnd.climate.rgb-cir.geotiff',
      'image/vnd.climate.waterstress.geotiff',
      'image/vnd.climate.elevation.geotiff',
      'image/vnd.climate.raw.geotiff',
      'application/vnd.climate.field.geojson',
      'application/vnd.climate.rx.planting.shp',
      'application/vnd.climate.prescription.zones.shp',
      'application/vnd.climate.modus.xml',
      'application/vnd.climate.stand-count.geojson',
      'application/vnd.climate.weed-count.geojson',
      'application/vnd.climate.as-applied.zip',
      'application/vnd.climate.as-planted.zip',
      'application/vnd.climate.as-harvested.zip',
    )
    .describe('Content type representing data being uploaded (e.g. image/vnd.climate.rgb.geotiff)'),
  length: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Content size in bytes'),
  md5: type('string').describe('Base64 encoded md5 hash of the content'),
  'metadata?': MetadataSchema,
}).describe('Client request to upload data for a user.')

export type UploadSchema = typeof UploadSchema.infer

export const UploadStatusSchema = type({
  id: type('string.uuid').describe('Unique identifier for the upload.'),
  status: type(
    "'UPLOADING' | 'INVALID' | 'PENDING' | 'INBOX' | 'DECLINED' | 'IMPORTING' | 'SUCCESS'",
  ).describe(
    'Current status of the upload:\n  * `UPLOADING` - Uploading has started, parts are still coming in.\n  * `INVALID` - Upload has failed validity check.\n  * `PENDING` - Upload has been received by Climate and is being processed.\n  * `INBOX` - The upload is awaiting user acceptance in their Data Inbox.\n  * `DECLINED` - The user has declined the upload in their Data Inbox.\n  * `IMPORTING` - The user has accepted the upload and it is being imported into their account.\n  * `SUCCESS` - The upload has been successfully imported.\n',
  ),
})

export type UploadStatusSchema = typeof UploadStatusSchema.infer

export const UploadStatusQuerySchema = type({
  ids: type(type('string.uuid').describe('Unique identifier for the upload.')).array(),
})

export type UploadStatusQuerySchema = typeof UploadStatusQuerySchema.infer

export const UploadStatusesSchema = type({ results: type(UploadStatusSchema).array() })

export type UploadStatusesSchema = typeof UploadStatusesSchema.infer

export const UploadedBoundaryIdSchema = type({ id: 'string.uuid' }).describe(
  'Unique identifier of a successfully uploaded boundary',
)

export type UploadedBoundaryIdSchema = typeof UploadedBoundaryIdSchema.infer
