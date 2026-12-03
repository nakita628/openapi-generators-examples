import * as v from 'valibot'

export const ApplicationActivitySummarySchema = v.object({
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The time the application activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  endTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The start time of the application activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  fieldIds: v.pipe(
    v.array(v.string()),
    v.description('Array of field ids associated the application activity.'),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The id of an application activity.'),
  ),
  length: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The size in bytes of the raw application activity file.'),
  ),
  startTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The start time of the application activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The time the application activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
})

export type ApplicationActivitySummarySchema = v.InferOutput<
  typeof ApplicationActivitySummarySchema
>

export const ApplicationActivitiesSchema = v.pipe(
  v.object({ results: v.array(ApplicationActivitySummarySchema) }),
  v.description('A batch of application activities'),
)

export type ApplicationActivitiesSchema = v.InferOutput<typeof ApplicationActivitiesSchema>

export const BinaryDataSchema = v.pipe(v.file(), v.description('Binary contents'))

export type BinaryDataSchema = v.InferOutput<typeof BinaryDataSchema>

export const ApplicationActivityContentsSchema = v.object({ body: BinaryDataSchema })

export type ApplicationActivityContentsSchema = v.InferOutput<
  typeof ApplicationActivityContentsSchema
>

export const AreaSchema = v.pipe(
  v.object({
    q: v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    u: v.string(),
  }),
  v.description('Area with units. Units are always "hectare".'),
  v.metadata({ examples: [{ q: 1, u: 'hectare' }] }),
)

export type AreaSchema = v.InferOutput<typeof AreaSchema>

export const BinarySchema = v.file()

export type BinarySchema = v.InferOutput<typeof BinarySchema>

export const GeometrySchema = v.pipe(
  v.object({
    coordinates: v.array(v.string()),
    type: v.picklist(['Point', 'Polygon', 'MultiPolygon']),
  }),
  v.description('GeoJSON'),
  v.metadata({ examples: [{ coordinates: [0, 0], type: 'Point' }] }),
)

export type GeometrySchema = v.InferOutput<typeof GeometrySchema>

export const PointSchema = v.pipe(
  v.object({
    coordinates: v.array(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    type: v.string(),
  }),
  v.metadata({ examples: [{ coordinates: [-122.2, 38.1], type: 'Point' }] }),
)

export type PointSchema = v.InferOutput<typeof PointSchema>

export const BoundaryPropertiesSchema = v.pipe(
  v.object({ area: AreaSchema, centroid: PointSchema }),
  v.description('Properties map.'),
)

export type BoundaryPropertiesSchema = v.InferOutput<typeof BoundaryPropertiesSchema>

export const BoundarySchema = v.pipe(
  v.object({
    geometry: GeometrySchema,
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    properties: BoundaryPropertiesSchema,
    type: v.literal('Feature'),
  }),
  v.description('Arbitrary boundary.  GeoJSON Feature.'),
)

export type BoundarySchema = v.InferOutput<typeof BoundarySchema>

export const BoundariesSchema = v.pipe(
  v.object({ features: v.array(BoundarySchema), type: v.literal('FeatureCollection') }),
  v.description('A batch of boundary results'),
)

export type BoundariesSchema = v.InferOutput<typeof BoundariesSchema>

export const BoundariesQuerySchema = v.object({
  ids: v.array(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the boundary.'),
    ),
  ),
})

export type BoundariesQuerySchema = v.InferOutput<typeof BoundariesQuerySchema>

export const BoundaryUploadSchema = v.pipe(
  v.object({ geometry: GeometrySchema }),
  v.description('Arbitrary boundary in a geometry map'),
)

export type BoundaryUploadSchema = v.InferOutput<typeof BoundaryUploadSchema>

export const CreatedExportSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier for the export.'),
  ),
})

export type CreatedExportSchema = v.InferOutput<typeof CreatedExportSchema>

export const CreatedUploadSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.description('Successfully created upload request'),
)

export type CreatedUploadSchema = v.InferOutput<typeof CreatedUploadSchema>

export const EmptySchema = v.object({})

export type EmptySchema = v.InferOutput<typeof EmptySchema>

export const ErrorSchema = v.partial(
  v.object({
    error: v.object({
      code: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      message: v.pipe(v.string(), v.description('Description of the error encountered.')),
    }),
  }),
)

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>

export const ExportSchema = v.pipe(
  v.object({
    contentType: v.pipe(
      v.picklist([
        'application/vnd.climate.acrsi.geojson',
        'application/vnd.climate.harvest.geojson',
      ]),
      v.description(
        'Content type representing data being exported (e.g. application/vnd.climate.acrsi.geojson).',
      ),
    ),
    definition: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          "Additional specifications for a client's data export request, dependent on the content type.",
        ),
      ),
    ),
  }),
  v.description('Client request to export data from a user.'),
)

export type ExportSchema = v.InferOutput<typeof ExportSchema>

export const ExportContentsSchema = v.object({ body: BinaryDataSchema })

export type ExportContentsSchema = v.InferOutput<typeof ExportContentsSchema>

export const ExportStatusSchema = v.object({
  checksum: v.optional(
    v.pipe(v.string(), v.description("Base64 encoded MD5 hash of the export's contents.")),
  ),
  error: v.optional(
    v.pipe(v.string(), v.description('Message indicating reason for validation failure.')),
  ),
  size: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description("Size of the export's contents in bytes."),
    ),
  ),
  status: v.pipe(
    v.picklist(['PROCESSING', 'INVALID', 'EXPIRED', 'COMPLETED', 'NO_DATA']),
    v.description(
      'Current status of the export request:\n  * `PROCESSING` - Export request has been received by Climate and is being processed.\n  * `INVALID` - Export request has failed validity check.\n  * `EXPIRED` - Export contents have expired, and are no longer available for retrieval.\n  * `COMPLETED` - The export request has been successfully processed, and its contents are available for retrieval.\n  * `NO_DATA` - The export request completed successfully but generated no data.\n',
    ),
  ),
  xNextToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Token which may be used when executing an identical export in\nthe future, but which only wants export data which was not\npreviously exported.\nAssume a given field export request matches 12 fields today. And\ntomorrow it matches 15 fields. By passing the xNextToken in the\ndefinition section of tomorrow's field export request, only the\n3 additional fields would be exported. Note, all other parameters\npassed in the definition section must be identical to the original\nrequest.\n",
      ),
    ),
  ),
})

export type ExportStatusSchema = v.InferOutput<typeof ExportStatusSchema>

export const FarmOrganizationSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for a farm organization.'),
    ),
    name: v.pipe(v.string(), v.description('Name of the farm organization.')),
    type: v.pipe(v.literal('farm'), v.description('Type of the farm organization.')),
  }),
  v.description('Logical representation of a farm organization with a name and type.'),
  v.metadata({
    examples: [{ id: '00000000-0000-0000-0000-000000000000', name: 'Back Forty', type: 'farm' }],
  }),
)

export type FarmOrganizationSchema = v.InferOutput<typeof FarmOrganizationSchema>

export const ParentSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the parent of a farm organization.'),
    ),
    type: v.pipe(v.literal('farm'), v.description('Type of the parent of a farm organization.')),
  }),
  v.description('A minimal set of attributes regarding the parent of a farm organization.'),
)

export type ParentSchema = v.InferOutput<typeof ParentSchema>

export const FieldSchema = v.pipe(
  v.object({
    boundaryId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description("Unique identifier for the current Field's Boundary."),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for a Field.'),
    ),
    name: v.pipe(v.string(), v.description('Name of the Field.')),
    parent: ParentSchema,
    resourceOwnerId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier of the resource owner that owns the Field.'),
    ),
  }),
  v.description(
    'Logical representation of a Field with a name.  Spatial attributes of the Field are provided in the Boundary.',
  ),
  v.metadata({
    examples: [
      {
        boundaryId: '00000000-0000-0000-0000-000000000000',
        id: '00000000-0000-0000-0000-000000000000',
        name: 'Back Forty',
        parent: { id: '00000000-0000-0000-0000-000000000000', type: 'farm' },
        resourceOwnerId: '00000000-0000-0000-0000-000000000000',
      },
    ],
  }),
)

export type FieldSchema = v.InferOutput<typeof FieldSchema>

export const FieldsSchema = v.pipe(
  v.object({ results: v.array(FieldSchema) }),
  v.description('A batch of field results'),
)

export type FieldsSchema = v.InferOutput<typeof FieldsSchema>

export const HarvestActivitySummarySchema = v.object({
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The time the harvest activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  endTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The start time of the harvest activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  fieldIds: v.pipe(
    v.array(v.string()),
    v.description('Array of field ids associated the harvest activity.'),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The id of a harvest activity.'),
  ),
  length: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The size in bytes of the raw harvest activity file.'),
  ),
  startTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The start time of the harvest activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The time the harvest activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
})

export type HarvestActivitySummarySchema = v.InferOutput<typeof HarvestActivitySummarySchema>

export const HarvestActivitiesSchema = v.pipe(
  v.object({ results: v.array(HarvestActivitySummarySchema) }),
  v.description('A batch of harvest activities'),
)

export type HarvestActivitiesSchema = v.InferOutput<typeof HarvestActivitiesSchema>

export const HarvestActivityContentsSchema = v.object({ body: BinaryDataSchema })

export type HarvestActivityContentsSchema = v.InferOutput<typeof HarvestActivityContentsSchema>

export const MetadataSchema = v.any()

export type MetadataSchema = v.InferOutput<typeof MetadataSchema>

export const OperationSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the operation.'),
    ),
    name: v.pipe(v.string(), v.description('Name of the operation.')),
    resourceOwnerId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier of the resource owner that owns the Operation.'),
    ),
  }),
  v.description('Logical representation of an operation with a name and resource owner.'),
  v.metadata({
    examples: [
      {
        id: '00000000-0000-0000-0000-000000000000',
        name: 'Back Forty',
        resourceOwnerId: '00000000-0000-0000-0000-000000000000',
      },
    ],
  }),
)

export type OperationSchema = v.InferOutput<typeof OperationSchema>

export const OperationsSchema = v.pipe(
  v.object({ results: v.array(OperationSchema) }),
  v.description('A batch of operation results.'),
)

export type OperationsSchema = v.InferOutput<typeof OperationsSchema>

export const PlantingActivitySummarySchema = v.object({
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The time the planting activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  endTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The start time of the planting activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  fieldIds: v.pipe(
    v.array(v.string()),
    v.description('Array of field ids associated the planting activity.'),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The id of a planting activity.'),
  ),
  length: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The size in bytes of the raw planting activity file.'),
  ),
  startTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The start time of the planting activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The time the planting activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
})

export type PlantingActivitySummarySchema = v.InferOutput<typeof PlantingActivitySummarySchema>

export const PlantingActivitiesSchema = v.pipe(
  v.object({ results: v.array(PlantingActivitySummarySchema) }),
  v.description('A batch of planting activities'),
)

export type PlantingActivitiesSchema = v.InferOutput<typeof PlantingActivitiesSchema>

export const PlantingActivityContentsSchema = v.object({ body: BinaryDataSchema })

export type PlantingActivityContentsSchema = v.InferOutput<typeof PlantingActivityContentsSchema>

export const ResourceOwnerSchema = v.object({
  email: v.string(),
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  name: v.string(),
})

export type ResourceOwnerSchema = v.InferOutput<typeof ResourceOwnerSchema>

export const ScoutingTagSchema = v.object({ code: v.string() })

export type ScoutingTagSchema = v.InferOutput<typeof ScoutingTagSchema>

export const ScoutingObservationSchema = v.object({
  endTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  fieldIds: v.pipe(
    v.array(v.string()),
    v.description('Array of field ids associated with this observation.'),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The id of a scouting observation.'),
  ),
  location: v.pipe(
    GeometrySchema,
    v.description('Where the scouting observation occurred.  GeoJson in WGS84.'),
  ),
  locationDisplayColor: v.pipe(
    v.picklist(['#307af7', '#38d753', '#b037e4', '#ef3e3e', '#f7ec41', '#ff8439', '#808080']),
    v.description(
      'Color of scouting pin assigned in the Climate FieldView app.\nLimited in the Ux to a set of RGB values.\n* #307af7\n* #38d753\n* #b037e4\n* #ef3e3e\n* #f7ec41\n* #ff8439\n* #808080\n',
    ),
  ),
  note: v.pipe(
    v.string(),
    v.description('The text of the scouting observation. Maximum of 4000 characters.'),
  ),
  startTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  status: v.pipe(
    v.picklist(['ACTIVE', 'DELETED']),
    v.description('The status of the scouting observation For example : ACTIVE, DELETED'),
  ),
  tags: v.pipe(
    v.array(ScoutingTagSchema),
    v.description(
      'For example, ROCK_STONE, PONDING_WET, HAIL Maximum 20 tags allowed, 40 characters per tag.',
    ),
  ),
  timespan: v.pipe(v.picklist(['PERMANENT', 'SEASONAL']), v.description('Permanent or seasonal')),
  title: v.pipe(
    v.string(),
    v.description(
      'The title or summary of the scouting observation. 40 Characters long, no emojis, and leading and trailing whitespace will be trimmed.',
    ),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The time the scouting observation or any of its attachments was last updated.Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
})

export type ScoutingObservationSchema = v.InferOutput<typeof ScoutingObservationSchema>

export const ScoutingObservationAttachmentSchema = v.object({
  contentType: v.pipe(
    v.string(),
    v.description('The content type of the attachment, e.g. image/png.'),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('id of the attachment'),
  ),
  length: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('The number of bytes in the attachment.'),
  ),
  status: v.pipe(
    v.picklist(['ACTIVE', 'DELETED']),
    v.description('The status of the attachment. For example : ACTIVE, DELETED'),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The time the attachment was last updated.\nTime in ISO 8601 format with UTC timezone, 3 fractional seconds.\n(https://tools.ietf.org/html/rfc3339)\n',
    ),
  ),
})

export type ScoutingObservationAttachmentSchema = v.InferOutput<
  typeof ScoutingObservationAttachmentSchema
>

export const ScoutingObservationAttachmentContentsSchema = v.object({ body: BinaryDataSchema })

export type ScoutingObservationAttachmentContentsSchema = v.InferOutput<
  typeof ScoutingObservationAttachmentContentsSchema
>

export const ScoutingObservationAttachmentsSchema = v.pipe(
  v.object({ results: v.array(ScoutingObservationAttachmentSchema) }),
  v.description('A batch of scouting attachments'),
)

export type ScoutingObservationAttachmentsSchema = v.InferOutput<
  typeof ScoutingObservationAttachmentsSchema
>

export const ScoutingObservationSummarySchema = v.object({
  endTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The id of a scouting observation.'),
  ),
  startTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The time the scouting observation or any of its attachments was last updated.Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    ),
  ),
})

export type ScoutingObservationSummarySchema = v.InferOutput<
  typeof ScoutingObservationSummarySchema
>

export const ScoutingObservationsSchema = v.pipe(
  v.object({ results: v.array(ScoutingObservationSummarySchema) }),
  v.description('A batch of scouting observations'),
)

export type ScoutingObservationsSchema = v.InferOutput<typeof ScoutingObservationsSchema>

export const UploadSchema = v.pipe(
  v.object({
    contentType: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'Content type representing data being uploaded (e.g. image/vnd.climate.rgb.geotiff)',
      ),
    ),
    length: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Content size in bytes'),
    ),
    md5: v.pipe(v.string(), v.description('Base64 encoded md5 hash of the content')),
    metadata: v.optional(MetadataSchema),
  }),
  v.description('Client request to upload data for a user.'),
)

export type UploadSchema = v.InferOutput<typeof UploadSchema>

export const UploadStatusSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('Unique identifier for the upload.'),
  ),
  status: v.pipe(
    v.picklist(['UPLOADING', 'INVALID', 'PENDING', 'INBOX', 'DECLINED', 'IMPORTING', 'SUCCESS']),
    v.description(
      'Current status of the upload:\n  * `UPLOADING` - Uploading has started, parts are still coming in.\n  * `INVALID` - Upload has failed validity check.\n  * `PENDING` - Upload has been received by Climate and is being processed.\n  * `INBOX` - The upload is awaiting user acceptance in their Data Inbox.\n  * `DECLINED` - The user has declined the upload in their Data Inbox.\n  * `IMPORTING` - The user has accepted the upload and it is being imported into their account.\n  * `SUCCESS` - The upload has been successfully imported.\n',
    ),
  ),
})

export type UploadStatusSchema = v.InferOutput<typeof UploadStatusSchema>

export const UploadStatusQuerySchema = v.object({
  ids: v.array(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the upload.'),
    ),
  ),
})

export type UploadStatusQuerySchema = v.InferOutput<typeof UploadStatusQuerySchema>

export const UploadStatusesSchema = v.object({ results: v.array(UploadStatusSchema) })

export type UploadStatusesSchema = v.InferOutput<typeof UploadStatusesSchema>

export const UploadedBoundaryIdSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  v.description('Unique identifier of a successfully uploaded boundary'),
)

export type UploadedBoundaryIdSchema = v.InferOutput<typeof UploadedBoundaryIdSchema>
