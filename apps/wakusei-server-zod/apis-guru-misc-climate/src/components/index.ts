import * as z from 'zod'

export const ApplicationActivitySummarySchema = z.object({
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time the application activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    }),
  endTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The start time of the application activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    }),
  fieldIds: z
    .array(z.string())
    .meta({ description: 'Array of field ids associated the application activity.' }),
  id: z.uuid().meta({ description: 'The id of an application activity.' }),
  length: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The size in bytes of the raw application activity file.' }),
  startTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The start time of the application activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time the application activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    }),
})

export type ApplicationActivitySummarySchema = z.infer<typeof ApplicationActivitySummarySchema>

export const ApplicationActivitiesSchema = z
  .object({ results: z.array(ApplicationActivitySummarySchema) })
  .meta({ description: 'A batch of application activities' })

export type ApplicationActivitiesSchema = z.infer<typeof ApplicationActivitiesSchema>

export const BinaryDataSchema = z.file().meta({ description: 'Binary contents' })

export type BinaryDataSchema = z.infer<typeof BinaryDataSchema>

export const ApplicationActivityContentsSchema = z.object({ body: BinaryDataSchema })

export type ApplicationActivityContentsSchema = z.infer<typeof ApplicationActivityContentsSchema>

export const AreaSchema = z
  .object({ q: z.float32(), u: z.string() })
  .meta({
    description: 'Area with units. Units are always "hectare".',
    examples: [{ q: 1, u: 'hectare' }],
  })

export type AreaSchema = z.infer<typeof AreaSchema>

export const BinarySchema = z.file()

export type BinarySchema = z.infer<typeof BinarySchema>

export const GeometrySchema = z
  .object({ coordinates: z.array(z.string()), type: z.enum(['Point', 'Polygon', 'MultiPolygon']) })
  .meta({ description: 'GeoJSON', examples: [{ coordinates: [0, 0], type: 'Point' }] })

export type GeometrySchema = z.infer<typeof GeometrySchema>

export const PointSchema = z
  .object({ coordinates: z.array(z.float32()), type: z.string() })
  .meta({ examples: [{ coordinates: [-122.2, 38.1], type: 'Point' }] })

export type PointSchema = z.infer<typeof PointSchema>

export const BoundaryPropertiesSchema = z
  .object({ area: AreaSchema, centroid: PointSchema })
  .meta({ description: 'Properties map.' })

export type BoundaryPropertiesSchema = z.infer<typeof BoundaryPropertiesSchema>

export const BoundarySchema = z
  .object({
    geometry: GeometrySchema,
    id: z.uuid(),
    properties: BoundaryPropertiesSchema,
    type: z.literal('Feature'),
  })
  .meta({ description: 'Arbitrary boundary.  GeoJSON Feature.' })

export type BoundarySchema = z.infer<typeof BoundarySchema>

export const BoundariesSchema = z
  .object({ features: z.array(BoundarySchema), type: z.literal('FeatureCollection') })
  .meta({ description: 'A batch of boundary results' })

export type BoundariesSchema = z.infer<typeof BoundariesSchema>

export const BoundariesQuerySchema = z.object({
  ids: z.array(z.uuid().meta({ description: 'Unique identifier for the boundary.' })),
})

export type BoundariesQuerySchema = z.infer<typeof BoundariesQuerySchema>

export const BoundaryUploadSchema = z
  .object({ geometry: GeometrySchema })
  .meta({ description: 'Arbitrary boundary in a geometry map' })

export type BoundaryUploadSchema = z.infer<typeof BoundaryUploadSchema>

export const CreatedExportSchema = z.object({
  id: z.uuid().meta({ description: 'Unique identifier for the export.' }),
})

export type CreatedExportSchema = z.infer<typeof CreatedExportSchema>

export const CreatedUploadSchema = z
  .uuid()
  .meta({ description: 'Successfully created upload request' })

export type CreatedUploadSchema = z.infer<typeof CreatedUploadSchema>

export const EmptySchema = z.object({})

export type EmptySchema = z.infer<typeof EmptySchema>

export const ErrorSchema = z.object({
  error: z
    .object({
      code: z.string(),
      id: z.uuid(),
      message: z.string().meta({ description: 'Description of the error encountered.' }),
    })
    .exactOptional(),
})

export type ErrorSchema = z.infer<typeof ErrorSchema>

export const ExportSchema = z
  .object({
    contentType: z
      .enum(['application/vnd.climate.acrsi.geojson', 'application/vnd.climate.harvest.geojson'])
      .meta({
        description:
          'Content type representing data being exported (e.g. application/vnd.climate.acrsi.geojson).',
      }),
    definition: z
      .object({})
      .meta({
        description:
          "Additional specifications for a client's data export request, dependent on the content type.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Client request to export data from a user.' })

export type ExportSchema = z.infer<typeof ExportSchema>

export const ExportContentsSchema = z.object({ body: BinaryDataSchema })

export type ExportContentsSchema = z.infer<typeof ExportContentsSchema>

export const ExportStatusSchema = z.object({
  checksum: z
    .string()
    .meta({ description: "Base64 encoded MD5 hash of the export's contents." })
    .exactOptional(),
  error: z
    .string()
    .meta({ description: 'Message indicating reason for validation failure.' })
    .exactOptional(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: "Size of the export's contents in bytes." })
    .exactOptional(),
  status: z
    .enum(['PROCESSING', 'INVALID', 'EXPIRED', 'COMPLETED', 'NO_DATA'])
    .meta({
      description:
        'Current status of the export request:\n  * `PROCESSING` - Export request has been received by Climate and is being processed.\n  * `INVALID` - Export request has failed validity check.\n  * `EXPIRED` - Export contents have expired, and are no longer available for retrieval.\n  * `COMPLETED` - The export request has been successfully processed, and its contents are available for retrieval.\n  * `NO_DATA` - The export request completed successfully but generated no data.\n',
    }),
  xNextToken: z
    .string()
    .meta({
      description:
        "Token which may be used when executing an identical export in\nthe future, but which only wants export data which was not\npreviously exported.\nAssume a given field export request matches 12 fields today. And\ntomorrow it matches 15 fields. By passing the xNextToken in the\ndefinition section of tomorrow's field export request, only the\n3 additional fields would be exported. Note, all other parameters\npassed in the definition section must be identical to the original\nrequest.\n",
    })
    .exactOptional(),
})

export type ExportStatusSchema = z.infer<typeof ExportStatusSchema>

export const FarmOrganizationSchema = z
  .object({
    id: z.uuid().meta({ description: 'Unique identifier for a farm organization.' }),
    name: z.string().meta({ description: 'Name of the farm organization.' }),
    type: z.literal('farm').meta({ description: 'Type of the farm organization.' }),
  })
  .meta({
    description: 'Logical representation of a farm organization with a name and type.',
    examples: [{ id: '00000000-0000-0000-0000-000000000000', name: 'Back Forty', type: 'farm' }],
  })

export type FarmOrganizationSchema = z.infer<typeof FarmOrganizationSchema>

export const ParentSchema = z
  .object({
    id: z.uuid().meta({ description: 'Unique identifier for the parent of a farm organization.' }),
    type: z.literal('farm').meta({ description: 'Type of the parent of a farm organization.' }),
  })
  .meta({ description: 'A minimal set of attributes regarding the parent of a farm organization.' })

export type ParentSchema = z.infer<typeof ParentSchema>

export const FieldSchema = z
  .object({
    boundaryId: z
      .uuid()
      .meta({ description: "Unique identifier for the current Field's Boundary." }),
    id: z.uuid().meta({ description: 'Unique identifier for a Field.' }),
    name: z.string().meta({ description: 'Name of the Field.' }),
    parent: ParentSchema,
    resourceOwnerId: z
      .uuid()
      .meta({ description: 'Unique identifier of the resource owner that owns the Field.' }),
  })
  .meta({
    description:
      'Logical representation of a Field with a name.  Spatial attributes of the Field are provided in the Boundary.',
    examples: [
      {
        boundaryId: '00000000-0000-0000-0000-000000000000',
        id: '00000000-0000-0000-0000-000000000000',
        name: 'Back Forty',
        parent: { id: '00000000-0000-0000-0000-000000000000', type: 'farm' },
        resourceOwnerId: '00000000-0000-0000-0000-000000000000',
      },
    ],
  })

export type FieldSchema = z.infer<typeof FieldSchema>

export const FieldsSchema = z
  .object({ results: z.array(FieldSchema) })
  .meta({ description: 'A batch of field results' })

export type FieldsSchema = z.infer<typeof FieldsSchema>

export const HarvestActivitySummarySchema = z.object({
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time the harvest activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    }),
  endTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The start time of the harvest activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    }),
  fieldIds: z
    .array(z.string())
    .meta({ description: 'Array of field ids associated the harvest activity.' }),
  id: z.uuid().meta({ description: 'The id of a harvest activity.' }),
  length: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The size in bytes of the raw harvest activity file.' }),
  startTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The start time of the harvest activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time the harvest activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    }),
})

export type HarvestActivitySummarySchema = z.infer<typeof HarvestActivitySummarySchema>

export const HarvestActivitiesSchema = z
  .object({ results: z.array(HarvestActivitySummarySchema) })
  .meta({ description: 'A batch of harvest activities' })

export type HarvestActivitiesSchema = z.infer<typeof HarvestActivitiesSchema>

export const HarvestActivityContentsSchema = z.object({ body: BinaryDataSchema })

export type HarvestActivityContentsSchema = z.infer<typeof HarvestActivityContentsSchema>

export const MetadataSchema = z.any()

export type MetadataSchema = z.infer<typeof MetadataSchema>

export const OperationSchema = z
  .object({
    id: z.uuid().meta({ description: 'Unique identifier for the operation.' }),
    name: z.string().meta({ description: 'Name of the operation.' }),
    resourceOwnerId: z
      .uuid()
      .meta({ description: 'Unique identifier of the resource owner that owns the Operation.' }),
  })
  .meta({
    description: 'Logical representation of an operation with a name and resource owner.',
    examples: [
      {
        id: '00000000-0000-0000-0000-000000000000',
        name: 'Back Forty',
        resourceOwnerId: '00000000-0000-0000-0000-000000000000',
      },
    ],
  })

export type OperationSchema = z.infer<typeof OperationSchema>

export const OperationsSchema = z
  .object({ results: z.array(OperationSchema) })
  .meta({ description: 'A batch of operation results.' })

export type OperationsSchema = z.infer<typeof OperationsSchema>

export const PlantingActivitySummarySchema = z.object({
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time the planting activity was created. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    }),
  endTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The start time of the planting activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    }),
  fieldIds: z
    .array(z.string())
    .meta({ description: 'Array of field ids associated the planting activity.' }),
  id: z.uuid().meta({ description: 'The id of a planting activity.' }),
  length: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The size in bytes of the raw planting activity file.' }),
  startTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The start time of the planting activity. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time the planting activity was last updated. Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    }),
})

export type PlantingActivitySummarySchema = z.infer<typeof PlantingActivitySummarySchema>

export const PlantingActivitiesSchema = z
  .object({ results: z.array(PlantingActivitySummarySchema) })
  .meta({ description: 'A batch of planting activities' })

export type PlantingActivitiesSchema = z.infer<typeof PlantingActivitiesSchema>

export const PlantingActivityContentsSchema = z.object({ body: BinaryDataSchema })

export type PlantingActivityContentsSchema = z.infer<typeof PlantingActivityContentsSchema>

export const ResourceOwnerSchema = z.object({ email: z.string(), id: z.uuid(), name: z.string() })

export type ResourceOwnerSchema = z.infer<typeof ResourceOwnerSchema>

export const ScoutingTagSchema = z.object({ code: z.string() })

export type ScoutingTagSchema = z.infer<typeof ScoutingTagSchema>

export const ScoutingObservationSchema = z.object({
  endTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    }),
  fieldIds: z
    .array(z.string())
    .meta({ description: 'Array of field ids associated with this observation.' }),
  id: z.uuid().meta({ description: 'The id of a scouting observation.' }),
  location: GeometrySchema.meta({
    description: 'Where the scouting observation occurred.  GeoJson in WGS84.',
  }),
  locationDisplayColor: z
    .enum(['#307af7', '#38d753', '#b037e4', '#ef3e3e', '#f7ec41', '#ff8439', '#808080'])
    .meta({
      description:
        'Color of scouting pin assigned in the Climate FieldView app.\nLimited in the Ux to a set of RGB values.\n* #307af7\n* #38d753\n* #b037e4\n* #ef3e3e\n* #f7ec41\n* #ff8439\n* #808080\n',
    }),
  note: z
    .string()
    .meta({ description: 'The text of the scouting observation. Maximum of 4000 characters.' }),
  startTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    }),
  status: z
    .enum(['ACTIVE', 'DELETED'])
    .meta({ description: 'The status of the scouting observation For example : ACTIVE, DELETED' }),
  tags: z
    .array(ScoutingTagSchema)
    .meta({
      description:
        'For example, ROCK_STONE, PONDING_WET, HAIL Maximum 20 tags allowed, 40 characters per tag.',
    }),
  timespan: z.enum(['PERMANENT', 'SEASONAL']).meta({ description: 'Permanent or seasonal' }),
  title: z
    .string()
    .meta({
      description:
        'The title or summary of the scouting observation. 40 Characters long, no emojis, and leading and trailing whitespace will be trimmed.',
    }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time the scouting observation or any of its attachments was last updated.Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    }),
})

export type ScoutingObservationSchema = z.infer<typeof ScoutingObservationSchema>

export const ScoutingObservationAttachmentSchema = z.object({
  contentType: z
    .string()
    .meta({ description: 'The content type of the attachment, e.g. image/png.' }),
  id: z.uuid().meta({ description: 'id of the attachment' }),
  length: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The number of bytes in the attachment.' }),
  status: z
    .enum(['ACTIVE', 'DELETED'])
    .meta({ description: 'The status of the attachment. For example : ACTIVE, DELETED' }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time the attachment was last updated.\nTime in ISO 8601 format with UTC timezone, 3 fractional seconds.\n(https://tools.ietf.org/html/rfc3339)\n',
    }),
})

export type ScoutingObservationAttachmentSchema = z.infer<
  typeof ScoutingObservationAttachmentSchema
>

export const ScoutingObservationAttachmentContentsSchema = z.object({ body: BinaryDataSchema })

export type ScoutingObservationAttachmentContentsSchema = z.infer<
  typeof ScoutingObservationAttachmentContentsSchema
>

export const ScoutingObservationAttachmentsSchema = z
  .object({ results: z.array(ScoutingObservationAttachmentSchema) })
  .meta({ description: 'A batch of scouting attachments' })

export type ScoutingObservationAttachmentsSchema = z.infer<
  typeof ScoutingObservationAttachmentsSchema
>

export const ScoutingObservationSummarySchema = z.object({
  endTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    }),
  id: z.uuid().meta({ description: 'The id of a scouting observation.' }),
  startTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The start time of the scouting observation. Time in ISO 8601 format with UTC timezone, 3 fractional seconds (https://tools.ietf.org/html/rfc3339).',
    }),
  updatedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time the scouting observation or any of its attachments was last updated.Time in ISO 8601 format with UTC timezone, 3 fractional seconds. (https://tools.ietf.org/html/rfc3339).',
    }),
})

export type ScoutingObservationSummarySchema = z.infer<typeof ScoutingObservationSummarySchema>

export const ScoutingObservationsSchema = z
  .object({ results: z.array(ScoutingObservationSummarySchema) })
  .meta({ description: 'A batch of scouting observations' })

export type ScoutingObservationsSchema = z.infer<typeof ScoutingObservationsSchema>

export const UploadSchema = z
  .object({
    contentType: z
      .enum([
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
      ])
      .meta({
        description:
          'Content type representing data being uploaded (e.g. image/vnd.climate.rgb.geotiff)',
      }),
    length: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Content size in bytes' }),
    md5: z.string().meta({ description: 'Base64 encoded md5 hash of the content' }),
    metadata: MetadataSchema.exactOptional(),
  })
  .meta({ description: 'Client request to upload data for a user.' })

export type UploadSchema = z.infer<typeof UploadSchema>

export const UploadStatusSchema = z.object({
  id: z.uuid().meta({ description: 'Unique identifier for the upload.' }),
  status: z
    .enum(['UPLOADING', 'INVALID', 'PENDING', 'INBOX', 'DECLINED', 'IMPORTING', 'SUCCESS'])
    .meta({
      description:
        'Current status of the upload:\n  * `UPLOADING` - Uploading has started, parts are still coming in.\n  * `INVALID` - Upload has failed validity check.\n  * `PENDING` - Upload has been received by Climate and is being processed.\n  * `INBOX` - The upload is awaiting user acceptance in their Data Inbox.\n  * `DECLINED` - The user has declined the upload in their Data Inbox.\n  * `IMPORTING` - The user has accepted the upload and it is being imported into their account.\n  * `SUCCESS` - The upload has been successfully imported.\n',
    }),
})

export type UploadStatusSchema = z.infer<typeof UploadStatusSchema>

export const UploadStatusQuerySchema = z.object({
  ids: z.array(z.uuid().meta({ description: 'Unique identifier for the upload.' })),
})

export type UploadStatusQuerySchema = z.infer<typeof UploadStatusQuerySchema>

export const UploadStatusesSchema = z.object({ results: z.array(UploadStatusSchema) })

export type UploadStatusesSchema = z.infer<typeof UploadStatusesSchema>

export const UploadedBoundaryIdSchema = z
  .object({ id: z.uuid() })
  .meta({ description: 'Unique identifier of a successfully uploaded boundary' })

export type UploadedBoundaryIdSchema = z.infer<typeof UploadedBoundaryIdSchema>
