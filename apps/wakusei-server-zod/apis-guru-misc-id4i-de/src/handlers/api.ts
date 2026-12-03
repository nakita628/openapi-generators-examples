import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApiKeyCreationRequestSchema,
  ApiKeyPresentationSchema,
  AppInfoPresentationSchema,
  BillingPositionSchema,
  CreateCollectionRequestSchema,
  CreateGuidRequestSchema,
  DocumentSchema,
  GuidCollectionSchema,
  GuidSchema,
  HistoryItemSchema,
  Id4nPresentationSchema,
  Id4nSchema,
  ImportGS1CodesRequestSchema,
  ListOfId4nPropertiesSchema,
  ListOfId4nsSchema,
  OrganizationAddressSchema,
  OrganizationSchema,
  OrganizationUserInvitationSchema,
  PaginatedResponseOfApiKeyPresentationSchema,
  PaginatedResponseOfApiKeyPrivilegeInfoSchema,
  PaginatedResponseOfApiKeyPrivilegeSchema,
  PaginatedResponseOfChangeLogEntrySchema,
  PaginatedResponseOfCountrySchema,
  PaginatedResponseOfDocumentSchema,
  PaginatedResponseOfGuidCollectionSchema,
  PaginatedResponseOfGuidSchema,
  PaginatedResponseOfHistoryItemSchema,
  PaginatedResponseOfId4nPresentationSchema,
  PaginatedResponseOfOrganizationSchema,
  PaginatedResponseOfPartnerOrganizationSchema,
  PaginatedResponseOfRoleSchema,
  PaginatedResponseOfUserPresentationSchema,
  PaginatedResponseOfUserRolesSchema,
  PaginatedResponseOfstringSchema,
  PublicImagePresentationSchema,
  QueuePresentationSchema,
  RouteSchema,
  RoutingFileSchema,
  ServiceCostsSchema,
  TransferSendInfoSchema,
  UserPresentationSchema,
  VisibilitySchema,
  VisibilityUpdateSchema,
} from '../components'

export const getApiV1Apikeys = os
  .route({
    method: 'GET',
    path: '/api/v1/apikeys',
    tags: ['Api Keys'],
    summary: 'Find API key by organization',
    description:
      'Finding all API key assigned to the specified organization in a paginated manner.',
  })
  .input(
    z.object({
      organizationId: z.string().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedResponseOfApiKeyPresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Apikeys = os
  .route({
    method: 'POST',
    path: '/api/v1/apikeys',
    tags: ['Api Keys'],
    summary: 'Create API key',
    description: 'Creation of a new API key.',
  })
  .input(ApiKeyCreationRequestSchema)
  .output(ApiKeyPresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ApikeysPrivileges = os
  .route({
    method: 'GET',
    path: '/api/v1/apikeys/privileges',
    tags: ['Api Keys'],
    summary: 'List all privileges',
    description: 'Listing all possible API key privileges.',
  })
  .input(
    z.object({
      id4nConcerning: z.stringbool().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedResponseOfApiKeyPrivilegeInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ApikeysKey = os
  .route({
    method: 'GET',
    path: '/api/v1/apikeys/{key}',
    tags: ['Api Keys'],
    summary: 'Show API key',
    description: 'Showing the details of an API key.',
  })
  .input(z.object({ key: z.string() }))
  .output(ApiKeyPresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ApikeysKey = os
  .route({
    method: 'PUT',
    path: '/api/v1/apikeys/{key}',
    tags: ['Api Keys'],
    summary: 'Update API keys',
    description:
      'API keys can be updated with new labels, and be activated and deactivated. The secret or UUID cannot be changed.',
  })
  .input(
    z.object({
      key: z.string(),
      active: z.boolean().exactOptional(),
      newLabel: z.string().min(5).max(50),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ApikeysKey = os
  .route({
    method: 'DELETE',
    path: '/api/v1/apikeys/{key}',
    tags: ['Api Keys'],
    summary: 'Delete API key',
    description: 'Deletion of an API key.',
  })
  .input(z.object({ key: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ApikeysKeyPrivileges = os
  .route({
    method: 'GET',
    path: '/api/v1/apikeys/{key}/privileges',
    tags: ['Api Keys'],
    summary: 'List privileges',
  })
  .input(
    z.object({
      key: z.string(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedResponseOfApiKeyPrivilegeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ApikeysKeyPrivileges = os
  .route({
    method: 'POST',
    path: '/api/v1/apikeys/{key}/privileges',
    tags: ['Api Keys'],
    summary: 'Add privilege',
  })
  .input(z.object({ key: z.string(), privilege: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ApikeysKeyPrivileges = os
  .route({
    method: 'DELETE',
    path: '/api/v1/apikeys/{key}/privileges',
    tags: ['Api Keys'],
    summary: 'Remove privilege',
  })
  .input(z.object({ key: z.string(), privilege: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ApikeysKeyPrivilegesPrivilegeId4ns = os
  .route({
    method: 'GET',
    path: '/api/v1/apikeys/{key}/privileges/{privilege}/id4ns',
    tags: ['Api Keys'],
    summary: 'ID4ns of a privilege',
    description: 'Listing ID4ns of a id4n concerning privilege',
  })
  .input(
    z.object({
      key: z.string(),
      privilege: z.string(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedResponseOfId4nPresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ApikeysKeyPrivilegesPrivilegeId4ns = os
  .route({
    method: 'POST',
    path: '/api/v1/apikeys/{key}/privileges/{privilege}/id4ns',
    tags: ['Api Keys'],
    summary: 'Add ID4ns of a privilege',
  })
  .input(
    z.object({
      key: z.string(),
      privilege: z.string(),
      id4ns: z.array(z.string()).meta({ description: 'A list of id4ns.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ApikeysKeyPrivilegesPrivilegeId4ns = os
  .route({
    method: 'DELETE',
    path: '/api/v1/apikeys/{key}/privileges/{privilege}/id4ns',
    tags: ['Api Keys'],
    summary: 'Remove id4ns of a privilege',
  })
  .input(
    z.object({
      key: z.string(),
      privilege: z.string(),
      id4ns: z.array(z.string()).meta({ description: 'A list of id4ns.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BillingOrganizationId = os
  .route({
    method: 'GET',
    path: '/api/v1/billing/{organizationId}',
    tags: ['Billing'],
    summary: 'Get billing amount of services for a given organization',
  })
  .input(
    z.object({
      organizationId: z.string(),
      fromDate: z.iso.datetime({ offset: true }).exactOptional(),
      toDate: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(ServiceCostsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1BillingOrganizationIdPositions = os
  .route({
    method: 'GET',
    path: '/api/v1/billing/{organizationId}/positions',
    tags: ['Billing'],
    summary: 'Get billing positions for a given organization',
  })
  .input(
    z.object({
      organizationId: z.string(),
      fromDate: z.iso.datetime({ offset: true }).exactOptional(),
      toDate: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(z.array(BillingPositionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChangelogOrganizationOrganizationId = os
  .route({
    method: 'GET',
    path: '/api/v1/changelog/organization/{organizationId}/',
    tags: ['Auditing'],
    summary: 'List change log entries of an organization',
    description: 'Listing change log entries of the specified organization id.',
  })
  .input(
    z.object({
      organizationId: z.string(),
      messageMimeType: z.string().default('text/mustache').exactOptional(),
      fromDate: z.iso.datetime({ offset: true }).exactOptional(),
      toDate: z.iso.datetime({ offset: true }).exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedResponseOfChangeLogEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Collections = os
  .route({
    method: 'POST',
    path: '/api/v1/collections',
    tags: ['Collections'],
    summary: 'Create collection',
  })
  .input(CreateCollectionRequestSchema)
  .output(Id4nSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CollectionsId4n = os
  .route({
    method: 'GET',
    path: '/api/v1/collections/{id4n}',
    tags: ['Collections'],
    summary: 'Find collection',
  })
  .input(z.object({ id4n: z.string() }))
  .output(GuidCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CollectionsId4n = os
  .route({
    method: 'DELETE',
    path: '/api/v1/collections/{id4n}',
    tags: ['Collections'],
    summary: 'Delete collection',
  })
  .input(z.object({ id4n: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1CollectionsId4n = os
  .route({
    method: 'PATCH',
    path: '/api/v1/collections/{id4n}',
    tags: ['Collections'],
    summary: 'Update collection',
    description: 'Update collection changing only the given values',
  })
  .input(
    z.object({
      id4n: z.string(),
      createdTimestamp: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'The UTC unix timestamp of when this collection has been created',
          readOnly: true,
        })
        .exactOptional(),
      holderOrganizationId: z
        .string()
        .meta({ description: 'Organization namespace of the holder of the collection' })
        .exactOptional(),
      label: z.string().min(5).max(128).exactOptional(),
      ownerOrganizationId: z
        .string()
        .meta({ description: 'Organization namespace of the collection owner', readOnly: true })
        .exactOptional(),
      physicalState: z
        .enum(['UNATTACHED', 'ATTACHED', 'DETACHED'])
        .meta({ description: 'Physical attachment state of the collection' })
        .exactOptional(),
      type: z
        .enum(['ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION'])
        .meta({ readOnly: true })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CollectionsId4nElements = os
  .route({
    method: 'GET',
    path: '/api/v1/collections/{id4n}/elements',
    tags: ['Collections'],
    summary: 'List contents of the collection',
  })
  .input(
    z.object({
      id4n: z.string(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      organizationId: z.string().exactOptional(),
    }),
  )
  .output(PaginatedResponseOfGuidSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CollectionsId4nElements = os
  .route({
    method: 'POST',
    path: '/api/v1/collections/{id4n}/elements',
    tags: ['Collections'],
    summary: 'Add elements to collection',
  })
  .input(
    z.object({
      id4n: z.string(),
      id4ns: z.array(z.string()).meta({ description: 'A list of id4ns.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CollectionsId4nElements = os
  .route({
    method: 'DELETE',
    path: '/api/v1/collections/{id4n}/elements',
    tags: ['Collections'],
    summary: 'Remove elements from collection',
  })
  .input(
    z.object({
      id4n: z.string(),
      id4ns: z.array(z.string()).meta({ description: 'A list of id4ns.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Countries = os
  .route({
    method: 'GET',
    path: '/api/v1/countries',
    tags: ['Organizations'],
    summary: 'List countries',
  })
  .input(
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedResponseOfCountrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DocumentsId4n = os
  .route({
    method: 'GET',
    path: '/api/v1/documents/{id4n}',
    tags: ['Storage'],
    summary: 'List documents',
    description: 'Listing all documents of an id4n',
  })
  .input(
    z.object({
      id4n: z.string(),
      owner: z.string().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedResponseOfDocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DocumentsId4nOrganizationId = os
  .route({
    method: 'GET',
    path: '/api/v1/documents/{id4n}/{organizationId}',
    tags: ['Storage'],
    summary: 'List organization specific documents',
    description: 'Listing documents of an id4n seen by a specified organization',
  })
  .input(
    z.object({
      organizationId: z.string(),
      id4n: z.string(),
      owner: z.string().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedResponseOfDocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DocumentsId4nOrganizationId = os
  .route({
    method: 'POST',
    path: '/api/v1/documents/{id4n}/{organizationId}',
    tags: ['Storage'],
    summary: 'Create an document for an id4n',
    description:
      "The documents' mime type is suggested on octet-stream data. Otherwise the specified content mime type is used.",
  })
  .input(z.object({ organizationId: z.string(), id4n: z.string() }))
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1DocumentsId4nOrganizationId = os
  .route({
    method: 'PUT',
    path: '/api/v1/documents/{id4n}/{organizationId}',
    tags: ['Storage'],
    summary: 'Put an document for an id4n',
    description: 'Creating or overwriting an existing document ',
  })
  .input(z.object({ organizationId: z.string(), id4n: z.string() }))
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DocumentsId4nOrganizationIdFileName = os
  .route({
    method: 'GET',
    path: '/api/v1/documents/{id4n}/{organizationId}/{fileName}',
    tags: ['Storage'],
    summary: 'Read document contents',
  })
  .input(z.object({ organizationId: z.string(), id4n: z.string(), fileName: z.string() }))
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1DocumentsId4nOrganizationIdFileName = os
  .route({
    method: 'DELETE',
    path: '/api/v1/documents/{id4n}/{organizationId}/{fileName}',
    tags: ['Storage'],
    summary: 'Delete a document',
  })
  .input(z.object({ organizationId: z.string(), id4n: z.string(), fileName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DocumentsId4nOrganizationIdFileNameMetadata = os
  .route({
    method: 'GET',
    path: '/api/v1/documents/{id4n}/{organizationId}/{fileName}/metadata',
    tags: ['Storage'],
    summary: 'Retrieve a document (meta-data only, no content)',
  })
  .input(z.object({ organizationId: z.string(), id4n: z.string(), fileName: z.string() }))
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1DocumentsId4nOrganizationIdFileNameMetadata = os
  .route({
    method: 'PATCH',
    path: '/api/v1/documents/{id4n}/{organizationId}/{fileName}/metadata',
    tags: ['Storage'],
    summary: 'Update a document',
  })
  .input(
    z.object({
      organizationId: z.string(),
      id4n: z.string(),
      fileName: z.string(),
      filename: z
        .string()
        .meta({ description: 'File Name', examples: ['publicInfo.pdf'] })
        .exactOptional(),
      mimeType: z
        .string()
        .meta({ description: 'Mime Type', examples: ['text/plain'] })
        .exactOptional(),
      visibility: VisibilityUpdateSchema.exactOptional(),
    }),
  )
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Guids = os
  .route({
    method: 'POST',
    path: '/api/v1/guids',
    tags: ['Guids'],
    summary: 'Create GUID(s)',
    description: 'Creating one or more GUIDs with a specified length.',
  })
  .input(CreateGuidRequestSchema)
  .output(ListOfId4nsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GuidsWithoutCollection = os
  .route({
    method: 'GET',
    path: '/api/v1/guids/withoutCollection',
    tags: ['Guids'],
    summary: 'Retrieve GUIDs not in any collection',
  })
  .input(
    z.object({
      organizationId: z.string(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedResponseOfGuidSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GuidsId4n = os
  .route({
    method: 'GET',
    path: '/api/v1/guids/{id4n}',
    tags: ['Guids'],
    summary: 'Retrieve GUID information',
  })
  .input(z.object({ id4n: z.string(), organizationId: z.string().exactOptional() }))
  .output(GuidSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1GuidsId4n = os
  .route({
    method: 'PATCH',
    path: '/api/v1/guids/{id4n}',
    tags: ['Guids'],
    summary: 'Change GUID information.',
    description: 'Allows ownership transfer.',
  })
  .input(
    z.object({
      id4n: z.string(),
      createdTimestamp: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'The UTC unix timestamp of when this GUID has been created',
          examples: [1517232722],
          readOnly: true,
        })
        .exactOptional(),
      holderOrganizationId: z
        .string()
        .meta({ description: 'Organization namespace of the GUID holder', readOnly: true })
        .exactOptional(),
      ownerOrganizationId: z
        .string()
        .meta({ description: 'Organization namespace of the GUID owner', readOnly: true })
        .exactOptional(),
      physicalState: z
        .enum(['UNATTACHED', 'ATTACHED', 'DETACHED'])
        .meta({ description: 'Physical attachment state of the GUID' })
        .exactOptional(),
      properties: z
        .record(z.string(), z.string())
        .meta({
          description: 'The properties of the organization',
          examples: ['de.example'],
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1HistoryId4n = os
  .route({
    method: 'GET',
    path: '/api/v1/history/{id4n}',
    tags: ['History'],
    summary: 'List history',
    description: 'Lists the history of a GUID',
  })
  .input(
    z.object({
      id4n: z.string(),
      includePrivate: z.stringbool().default(true).exactOptional(),
      organization: z.string().exactOptional(),
      type: z
        .union([
          z.literal('CREATED'),
          z.literal('DESTROYED'),
          z.literal('RECYCLED'),
          z.literal('SHIPMENT_PREPARED'),
          z.literal('STORED'),
          z.literal('RETRIEVED_FROM_STORAGE'),
          z.literal('PACKAGED'),
          z.literal('DISPATCHED'),
          z.literal('RECEIVED'),
          z.literal('DELIVERY_REFUSED'),
          z.literal('REPROCESSING_STARTED'),
          z.literal('REPROCESSING_STEP_STARTED'),
          z.literal('REPROCESSING_STEP_CANCELLED'),
          z.literal('REPROCESSING_STEP_FINISHED'),
          z.literal('REPROCESSING_CANCELLED'),
          z.literal('REPROCESSING_FINISHED'),
          z.literal('DISASSEMBLED'),
          z.literal('MAINTENANCE_STARTED'),
          z.literal('MAINTENANCE_STEP_STARTED'),
          z.literal('MAINTENANCE_STEP_CANCELLED'),
          z.literal('MAINTENANCE_STEP_FINISHED'),
          z.literal('MAINTENANCE_CANCELLED'),
          z.literal('MAINTENANCE_FINISHED'),
          z.literal('PRODUCTION_STARTED'),
          z.literal('PRODUCTION_CANCELLED'),
          z.literal('PRODUCTION_FINISHED'),
          z.literal('PRODUCTION_STEP_STARTED'),
          z.literal('PRODUCTION_STEP_CANCELLED'),
          z.literal('PRODUCTION_STEP_FINISHED'),
          z.literal('QUALITY_CHECK_PERFORMED'),
        ])
        .exactOptional(),
      qualifier: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      fromDate: z.iso.datetime({ offset: true }).exactOptional(),
      toDate: z.iso.datetime({ offset: true }).exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedResponseOfHistoryItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1HistoryId4n = os
  .route({
    method: 'POST',
    path: '/api/v1/history/{id4n}',
    tags: ['History'],
    summary: 'Add history item',
    description: 'Add a new history item',
  })
  .input(
    z.object({
      id4n: z.string(),
      additionalProperties: z
        .record(z.string(), z.string())
        .meta({ description: 'History items custom additional properties' })
        .exactOptional(),
      organizationId: z
        .string()
        .meta({ description: 'Originator of the history item', examples: ['org.acme'] }),
      ownerOrganizationId: z
        .string()
        .meta({
          description: 'Owner of the history item',
          examples: ['de.bluerain'],
          readOnly: true,
        })
        .exactOptional(),
      sequenceId: z
        .int32()
        .meta({
          description:
            'Forms the primary key of the history item together with the GUID and the organizationId',
          examples: [9784],
          readOnly: true,
        })
        .exactOptional(),
      timestamp: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'History item timestamp', examples: [1517232722], readOnly: true })
        .exactOptional(),
      type: z
        .enum([
          'CREATED',
          'DESTROYED',
          'RECYCLED',
          'SHIPMENT_PREPARED',
          'STORED',
          'RETRIEVED_FROM_STORAGE',
          'PACKAGED',
          'DISPATCHED',
          'RECEIVED',
          'DELIVERY_REFUSED',
          'REPROCESSING_STARTED',
          'REPROCESSING_STEP_STARTED',
          'REPROCESSING_STEP_CANCELLED',
          'REPROCESSING_STEP_FINISHED',
          'REPROCESSING_CANCELLED',
          'REPROCESSING_FINISHED',
          'DISASSEMBLED',
          'MAINTENANCE_STARTED',
          'MAINTENANCE_STEP_STARTED',
          'MAINTENANCE_STEP_CANCELLED',
          'MAINTENANCE_STEP_FINISHED',
          'MAINTENANCE_CANCELLED',
          'MAINTENANCE_FINISHED',
          'PRODUCTION_STARTED',
          'PRODUCTION_CANCELLED',
          'PRODUCTION_FINISHED',
          'PRODUCTION_STEP_STARTED',
          'PRODUCTION_STEP_CANCELLED',
          'PRODUCTION_STEP_FINISHED',
          'QUALITY_CHECK_PERFORMED',
        ])
        .meta({ description: 'Type of the history item', examples: ['DISPATCHED'] }),
      visibility: VisibilitySchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1HistoryId4nOrganizationId = os
  .route({
    method: 'GET',
    path: '/api/v1/history/{id4n}/{organizationId}',
    tags: ['History'],
    summary: 'DEPRECATED - List history',
    description:
      'DEPRECATED - please use filteredList with organization parameter to achieve the same functionality',
    deprecated: true,
  })
  .input(
    z.object({
      id4n: z.string(),
      organizationId: z.string(),
      includePrivate: z.stringbool().default(true).exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedResponseOfHistoryItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1HistoryId4nOrganizationIdSequenceId = os
  .route({
    method: 'GET',
    path: '/api/v1/history/{id4n}/{organizationId}/{sequenceId}',
    tags: ['History'],
    summary: 'Get history item',
  })
  .input(
    z.object({
      id4n: z.string(),
      organizationId: z.string(),
      sequenceId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(HistoryItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1HistoryId4nOrganizationIdSequenceId = os
  .route({
    method: 'PATCH',
    path: '/api/v1/history/{id4n}/{organizationId}/{sequenceId}',
    tags: ['History'],
    summary: 'Update history item',
  })
  .input(
    z.object({
      id4n: z.string(),
      organizationId: z.string(),
      sequenceId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      visibility: VisibilitySchema.exactOptional(),
    }),
  )
  .output(HistoryItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1HistoryId4nOrganizationIdSequenceIdVisibility = os
  .route({
    method: 'PUT',
    path: '/api/v1/history/{id4n}/{organizationId}/{sequenceId}/visibility',
    tags: ['History'],
    summary: 'Set history item visibility',
  })
  .input(
    z.object({
      id4n: z.string(),
      organizationId: z.string(),
      sequenceId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      public: z
        .boolean()
        .meta({
          description: 'Document is publicly readable (if ID4N is owned by the same organization)',
          examples: [true],
        })
        .exactOptional(),
      sharedOrganizationIds: z
        .array(z.string())
        .meta({
          description:
            'Document is readable by these organizations (independend of ID4N ownership)',
          examples: [['de.acme', 'com.porsche', 'de.bluerain']],
        })
        .exactOptional(),
    }),
  )
  .output(HistoryItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Id4nsId4n = os
  .route({
    method: 'GET',
    path: '/api/v1/id4ns/{id4n}',
    tags: ['Guids'],
    summary: 'Retrieve ID4n information',
    description: 'Retrieving basic information about an ID like the type and the creation time.',
  })
  .input(z.object({ id4n: z.string(), organizationId: z.string().exactOptional() }))
  .output(Id4nPresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Id4nsId4nAlias = os
  .route({
    method: 'GET',
    path: '/api/v1/id4ns/{id4n}/alias',
    tags: ['Alias', 'Guids'],
    summary: 'Get all aliases for the given GUID or Collection.',
    description:
      'Looks up the alias for each alias type (group and single) and returns a map of all aliases found.',
  })
  .input(z.object({ id4n: z.string() }))
  .output(z.record(z.string(), z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Id4nsId4nAliasAliasType = os
  .route({
    method: 'POST',
    path: '/api/v1/id4ns/{id4n}/alias/{aliasType}',
    tags: ['Alias', 'Guids'],
    summary: 'Add alias for GUID or Collection',
    description:
      'Adds or replaces aliases for single ID4ns (alias type item and mapp) or groups of ID4ns (alias types gtin, ean and article)',
  })
  .input(
    z.object({
      id4n: z.string(),
      aliasType: z.enum([
        'gtin',
        'article',
        'mapp',
        'item',
        'rfid',
        'tracking',
        'eclass',
        'unspsc',
        'product',
        'material',
        'reference',
      ]),
      alias: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'An alias', examples: ['alias'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1Id4nsId4nAliasAliasType = os
  .route({
    method: 'DELETE',
    path: '/api/v1/id4ns/{id4n}/alias/{aliasType}',
    tags: ['Alias', 'Guids'],
    summary: 'Remove aliases from GUID or Collection',
    description: 'Remove the alias of the given type',
  })
  .input(
    z.object({
      id4n: z.string(),
      aliasType: z.enum([
        'gtin',
        'article',
        'mapp',
        'item',
        'rfid',
        'tracking',
        'eclass',
        'unspsc',
        'product',
        'material',
        'reference',
      ]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Id4nsId4nCollections = os
  .route({
    method: 'GET',
    path: '/api/v1/id4ns/{id4n}/collections',
    tags: ['Guids'],
    summary: 'Retrieve collections of an ID',
    description: 'Retrieving all owned or holding collections the specified id4n is assigned to.',
  })
  .input(
    z.object({
      id4n: z.string(),
      organizationId: z.string().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedResponseOfGuidCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Id4nsId4nProperties = os
  .route({
    method: 'GET',
    path: '/api/v1/id4ns/{id4n}/properties',
    tags: ['Collections', 'Guids'],
    summary: 'Retrieve ID4n properties',
    description: 'List all properties of an id4n.',
  })
  .input(z.object({ id4n: z.string(), organizationId: z.string().exactOptional() }))
  .output(z.record(z.string(), z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1Id4nsId4nProperties = os
  .route({
    method: 'DELETE',
    path: '/api/v1/id4ns/{id4n}/properties',
    tags: ['Collections', 'Guids'],
    summary: 'Delete ID4n properties',
    description:
      'Partial deletion of id4n properties. If the property does not exist, it will be ignored.',
  })
  .input(z.object({ id4n: z.string(), organizationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1Id4nsId4nProperties = os
  .route({
    method: 'PATCH',
    path: '/api/v1/id4ns/{id4n}/properties',
    tags: ['Collections', 'Guids'],
    summary: 'Patch ID4n properties',
    description:
      'Partial updating of id4n properties. If a property contains a null value the property will be deleted other values will be saved and overwritten if they already exist.',
  })
  .input(z.object({ id4n: z.string(), organizationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ImportGs1 = os
  .route({
    method: 'POST',
    path: '/api/v1/import/gs1',
    tags: ['Guids'],
    summary: 'Import GS1/MAPP codes',
    description: 'Importing GS1/MAPP codes that contain unique components.',
  })
  .input(ImportGS1CodesRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Info = os
  .route({
    method: 'GET',
    path: '/api/v1/info',
    tags: ['Meta Information'],
    summary: 'Retrieve version information about ID4i',
    description: 'Retrieving version information about ID4i.',
  })
  .output(AppInfoPresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MicrostorageId4nOrganization = os
  .route({
    method: 'GET',
    path: '/api/v1/microstorage/{id4n}/{organization}',
    tags: ['Storage'],
    summary: 'Read data from microstorage',
  })
  .input(z.object({ organization: z.string(), id4n: z.string() }))
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1MicrostorageId4nOrganization = os
  .route({
    method: 'PUT',
    path: '/api/v1/microstorage/{id4n}/{organization}',
    tags: ['Storage'],
    summary: 'Write data to microstorage',
  })
  .input(z.object({ organization: z.string(), id4n: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MultipleId4nsProperties = os
  .route({
    method: 'GET',
    path: '/api/v1/multiple/id4ns/properties',
    tags: ['Collections', 'Guids'],
    summary: 'Get multiple ID4n properties',
    description: 'Get a list of ID4n properties for the specified ID4ns.',
  })
  .input(
    z.object({
      id4ns: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
      organizationId: z.string().exactOptional(),
    }),
  )
  .output(ListOfId4nPropertiesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Organizations = os
  .route({
    method: 'POST',
    path: '/api/v1/organizations',
    tags: ['Organizations'],
    summary: 'Create organization',
    description: 'Creating a new organization.',
  })
  .input(OrganizationSchema)
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrganizationsOrganizationId = os
  .route({
    method: 'GET',
    path: '/api/v1/organizations/{organizationId}',
    tags: ['Organizations'],
    summary: 'Find organization by id/namespace',
    description: 'Returns a single organization.',
  })
  .input(z.object({ organizationId: z.string() }))
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrganizationsOrganizationId = os
  .route({
    method: 'PUT',
    path: '/api/v1/organizations/{organizationId}',
    tags: ['Organizations'],
    summary: 'Update organization',
  })
  .input(
    z.object({
      organizationId: z.string(),
      name: z
        .string()
        .min(3)
        .max(254)
        .meta({ description: 'The name of the organization', examples: ['ACME Inc.'] })
        .exactOptional(),
    }),
  )
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrganizationsOrganizationId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/organizations/{organizationId}',
    tags: ['Organizations'],
    summary: 'Delete organization',
  })
  .input(z.object({ organizationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrganizationsOrganizationIdAddressesBilling = os
  .route({
    method: 'GET',
    path: '/api/v1/organizations/{organizationId}/addresses/billing',
    tags: ['Organizations'],
    summary: 'Retrieve billing address',
  })
  .input(z.object({ organizationId: z.string() }))
  .output(OrganizationAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrganizationsOrganizationIdAddressesBilling = os
  .route({
    method: 'PUT',
    path: '/api/v1/organizations/{organizationId}/addresses/billing',
    tags: ['Organizations'],
    summary: 'Store billing address',
  })
  .input(
    z.object({
      organizationId: z.string(),
      city: z
        .string()
        .min(2)
        .max(99)
        .meta({ examples: ['MyCity'] }),
      companyName: z
        .string()
        .min(0)
        .max(254)
        .meta({ examples: ['ACME Inc.'] })
        .exactOptional(),
      countryCode: z
        .string()
        .min(0)
        .max(2)
        .meta({ description: 'The ISO 3166 two-letter country code', examples: ['DE'] }),
      countryName: z
        .string()
        .meta({ description: 'The country name', examples: ['Germany'], readOnly: true })
        .exactOptional(),
      firstname: z
        .string()
        .min(0)
        .max(255)
        .meta({ examples: ['Max'] }),
      lastname: z
        .string()
        .min(0)
        .max(255)
        .meta({ examples: ['Muster'] }),
      postCode: z
        .string()
        .min(2)
        .max(40)
        .meta({ examples: [12345] }),
      street: z
        .string()
        .min(3)
        .max(254)
        .meta({ examples: ['Examplestreet 1'] }),
      telephone: z
        .string()
        .min(0)
        .max(99)
        .meta({ description: 'The telephone number e.g.', examples: ['+49 8088 12345'] })
        .exactOptional(),
    }),
  )
  .output(OrganizationAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrganizationsOrganizationIdAddressesBilling = os
  .route({
    method: 'DELETE',
    path: '/api/v1/organizations/{organizationId}/addresses/billing',
    tags: ['Organizations'],
    summary: 'Remove billing address',
  })
  .input(z.object({ organizationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrganizationsOrganizationIdAddressesDefault = os
  .route({
    method: 'GET',
    path: '/api/v1/organizations/{organizationId}/addresses/default',
    tags: ['Organizations'],
    summary: 'Retrieve address',
  })
  .input(z.object({ organizationId: z.string() }))
  .output(OrganizationAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrganizationsOrganizationIdAddressesDefault = os
  .route({
    method: 'PUT',
    path: '/api/v1/organizations/{organizationId}/addresses/default',
    tags: ['Organizations'],
    summary: 'Store address',
  })
  .input(
    z.object({
      organizationId: z.string(),
      city: z
        .string()
        .min(2)
        .max(99)
        .meta({ examples: ['MyCity'] }),
      companyName: z
        .string()
        .min(0)
        .max(254)
        .meta({ examples: ['ACME Inc.'] })
        .exactOptional(),
      countryCode: z
        .string()
        .min(0)
        .max(2)
        .meta({ description: 'The ISO 3166 two-letter country code', examples: ['DE'] }),
      countryName: z
        .string()
        .meta({ description: 'The country name', examples: ['Germany'], readOnly: true })
        .exactOptional(),
      firstname: z
        .string()
        .min(0)
        .max(255)
        .meta({ examples: ['Max'] }),
      lastname: z
        .string()
        .min(0)
        .max(255)
        .meta({ examples: ['Muster'] }),
      postCode: z
        .string()
        .min(2)
        .max(40)
        .meta({ examples: [12345] }),
      street: z
        .string()
        .min(3)
        .max(254)
        .meta({ examples: ['Examplestreet 1'] }),
      telephone: z
        .string()
        .min(0)
        .max(99)
        .meta({ description: 'The telephone number e.g.', examples: ['+49 8088 12345'] })
        .exactOptional(),
    }),
  )
  .output(OrganizationAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrganizationsOrganizationIdCollections = os
  .route({
    method: 'GET',
    path: '/api/v1/organizations/{organizationId}/collections',
    tags: ['Collections', 'Organizations'],
    summary: 'Get collections of organization',
    description:
      'Retrieving all collections of an organization in a paginated manner. You may filter the results by specifying id4n properties with filter operations (eq, in, ne) in the query parameters. e.g. `com.yourcompany.orderId.eq=1234`  ',
  })
  .input(
    z.object({
      organizationId: z.string(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      type: z
        .enum(['ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION'])
        .exactOptional(),
      label: z.string().exactOptional(),
      labelPrefix: z.string().exactOptional(),
      property: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedResponseOfGuidCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrganizationsOrganizationIdLogo = os
  .route({
    method: 'POST',
    path: '/api/v1/organizations/{organizationId}/logo',
    tags: ['Organizations'],
    summary: 'Update organization logo',
    description: 'Updating an organization logo using a multipart file upload.',
  })
  .input(z.object({ organizationId: z.string() }))
  .output(PublicImagePresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrganizationsOrganizationIdLogo = os
  .route({
    method: 'DELETE',
    path: '/api/v1/organizations/{organizationId}/logo',
    tags: ['Organizations'],
    summary: 'Delete organization logo',
  })
  .input(z.object({ organizationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrganizationsOrganizationIdMessaging = os
  .route({
    method: 'GET',
    path: '/api/v1/organizations/{organizationId}/messaging',
    tags: ['Messaging'],
  })
  .input(z.object({ organizationId: z.string() }))
  .output(QueuePresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1OrganizationsOrganizationIdMessaging = os
  .route({
    method: 'PATCH',
    path: '/api/v1/organizations/{organizationId}/messaging',
    tags: ['Messaging'],
  })
  .input(
    z.object({
      organizationId: z.string(),
      active: z
        .boolean()
        .meta({
          description: 'If this value is set to false the queue will be deleted.',
          examples: [true],
        })
        .exactOptional(),
      id: z
        .string()
        .meta({ examples: ['<default>'] })
        .exactOptional(),
      purgeQueue: z
        .boolean()
        .meta({
          description: 'Set this value to true if you want to purge the queue.',
          examples: [false],
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrganizationsOrganizationIdMessagingEnqueueCustomMessage = os
  .route({
    method: 'POST',
    path: '/api/v1/organizations/{organizationId}/messaging/enqueueCustomMessage',
    tags: ['Messaging'],
    summary: 'Enqueue a custom message',
    description: 'Enqueue a custom organisation message with custom data.',
  })
  .input(
    z.object({
      organizationId: z.string(),
      data: z
        .record(z.string(), z.string())
        .meta({
          description: 'Custom data in a map. You may use JSON content',
          examples: ['x = y'],
        }),
      name: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description: 'The name of the message (organisation specific)',
          examples: ['<event name>'],
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrganizationsOrganizationIdPartner = os
  .route({
    method: 'GET',
    path: '/api/v1/organizations/{organizationId}/partner',
    tags: ['Organizations'],
    summary: 'Get partners of an organization',
    description: 'Listing partners in a paginated manner.',
  })
  .input(
    z.object({
      organizationId: z.string(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedResponseOfPartnerOrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1OrganizationsOrganizationIdPartner = os
  .route({
    method: 'PUT',
    path: '/api/v1/organizations/{organizationId}/partner',
    tags: ['Organizations'],
    summary: 'Add partner',
    description:
      'Adding a partner organization. If the given organization is already a partner the result will be state 200 too.',
  })
  .input(z.object({ organizationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrganizationsOrganizationIdPartner = os
  .route({
    method: 'DELETE',
    path: '/api/v1/organizations/{organizationId}/partner',
    tags: ['Organizations'],
    summary: 'Remove partner',
    description: 'Removing a partner organization',
  })
  .input(z.object({ organizationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrganizationsOrganizationIdPrivileges = os
  .route({
    method: 'GET',
    path: '/api/v1/organizations/{organizationId}/privileges',
    tags: ['Organizations'],
    summary: 'List my privileges',
    description: 'Listing all privileges of the current user/APIKey of the specified organization.',
  })
  .input(z.object({ organizationId: z.string() }))
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrganizationsOrganizationIdRoles = os
  .route({
    method: 'GET',
    path: '/api/v1/organizations/{organizationId}/roles',
    tags: ['Accounts', 'Organizations'],
    summary: 'List users and their roles',
    description: 'Listing users and their roles in a paginated manner.',
  })
  .input(
    z.object({
      organizationId: z.string(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedResponseOfUserRolesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrganizationsOrganizationIdUsers = os
  .route({
    method: 'GET',
    path: '/api/v1/organizations/{organizationId}/users',
    tags: ['Accounts', 'Organizations'],
    summary: 'Find users in organization',
    description: 'Finding users in the specified organization in a paginated manner.',
  })
  .input(
    z.object({
      organizationId: z.string(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedResponseOfUserPresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrganizationsOrganizationIdUsersInvite = os
  .route({
    method: 'POST',
    path: '/api/v1/organizations/{organizationId}/users/invite',
    tags: ['Accounts', 'Organizations'],
    summary: 'Invite Users',
  })
  .input(
    z.object({
      organizationId: z.string(),
      invitations: z.array(OrganizationUserInvitationSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrganizationsOrganizationIdUsersUsernameRoles = os
  .route({
    method: 'GET',
    path: '/api/v1/organizations/{organizationId}/users/{username}/roles',
    tags: ['Accounts', 'Organizations'],
    summary: 'Get user roles by username',
  })
  .input(
    z.object({
      organizationId: z.string(),
      username: z.string(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedResponseOfstringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1OrganizationsOrganizationIdUsersUsernameRoles = os
  .route({
    method: 'POST',
    path: '/api/v1/organizations/{organizationId}/users/{username}/roles',
    tags: ['Accounts', 'Organizations'],
    summary: 'Add role(s) to user',
  })
  .input(
    z.object({
      organizationId: z.string(),
      username: z.string(),
      roles: z.array(z.string()).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrganizationsOrganizationIdUsersUsernameRoles = os
  .route({
    method: 'DELETE',
    path: '/api/v1/organizations/{organizationId}/users/{username}/roles',
    tags: ['Accounts', 'Organizations'],
    summary: 'Remove role(s) from user',
  })
  .input(
    z.object({
      organizationId: z.string(),
      username: z.string(),
      roles: z.array(z.string()).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PublicDocumentsId4n = os
  .route({
    method: 'GET',
    path: '/api/v1/public/documents/{id4n}',
    tags: ['Public Services', 'Storage'],
    summary: 'List public documents',
    description: 'Listing all public documents of an id4n',
  })
  .input(
    z.object({
      id4n: z.string(),
      organizationId: z.string().exactOptional(),
      owner: z.string().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedResponseOfDocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PublicDocumentsId4nOrganizationIdFileName = os
  .route({
    method: 'GET',
    path: '/api/v1/public/documents/{id4n}/{organizationId}/{fileName}',
    tags: ['Public Services', 'Storage'],
    summary: 'Read public document contents',
  })
  .input(z.object({ organizationId: z.string(), id4n: z.string(), fileName: z.string() }))
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PublicDocumentsId4nOrganizationIdFileNameMetadata = os
  .route({
    method: 'GET',
    path: '/api/v1/public/documents/{id4n}/{organizationId}/{fileName}/metadata',
    tags: ['Public Services', 'Storage'],
    summary: 'Retrieve a public document (meta-data only, no content)',
  })
  .input(z.object({ organizationId: z.string(), id4n: z.string(), fileName: z.string() }))
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PublicHistoryId4n = os
  .route({
    method: 'GET',
    path: '/api/v1/public/history/{id4n}',
    tags: ['Public Services'],
    summary: 'Shows the public history of the given GUID',
    description: 'Only contains public history items',
  })
  .input(
    z.object({
      id4n: z.string(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedResponseOfHistoryItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PublicImageImageID = os
  .route({
    method: 'GET',
    path: '/api/v1/public/image/{imageID}',
    tags: ['Images', 'Public Services'],
    summary: 'Resolve image',
  })
  .input(z.object({ imageID: z.string() }))
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PublicOrganizationsOrganizationId = os
  .route({
    method: 'GET',
    path: '/api/v1/public/organizations/{organizationId}',
    tags: ['Public Services'],
    summary: 'Read public organization information',
  })
  .input(z.object({ organizationId: z.string() }))
  .output(OrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PublicRoutesId4n = os
  .route({
    method: 'GET',
    path: '/api/v1/public/routes/{id4n}',
    tags: ['Public Services'],
    summary: 'Retrieve all public routes for a GUID',
  })
  .input(
    z.object({
      id4n: z.string(),
      type: z.string().default('web'),
      interpolate: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(z.array(RouteSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Roles = os
  .route({
    method: 'GET',
    path: '/api/v1/roles',
    tags: ['Accounts'],
    summary: 'List roles',
    description: 'Listing of roles.',
  })
  .input(
    z.object({
      privilege: z.string().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedResponseOfRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RoutingfilesId4n = os
  .route({
    method: 'GET',
    path: '/api/v1/routingfiles/{id4n}',
    tags: ['Routing'],
    summary: 'Retrieve routing file',
  })
  .input(z.object({ id4n: z.string(), organizationId: z.string().exactOptional() }))
  .output(RoutingFileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1RoutingfilesId4n = os
  .route({
    method: 'PUT',
    path: '/api/v1/routingfiles/{id4n}',
    tags: ['Routing'],
    summary: 'Store routing file',
  })
  .input(
    z.object({
      id4n: z.string(),
      organizationId: z.string().exactOptional(),
      routing: RoutingFileSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RoutingfilesId4nRouteType = os
  .route({
    method: 'GET',
    path: '/api/v1/routingfiles/{id4n}/route/{type}',
    tags: ['Routing'],
    summary: 'Retrieve current route of a GUID (or ID4N)',
  })
  .input(
    z.object({
      id4n: z.string(),
      type: z.string(),
      privateRoutes: z.stringbool().default(true).exactOptional(),
      publicRoutes: z.stringbool().default(true).exactOptional(),
      interpolate: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(RouteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RoutingfilesId4nRoutesType = os
  .route({
    method: 'GET',
    path: '/api/v1/routingfiles/{id4n}/routes/{type}',
    tags: ['Routing'],
    summary: 'Retrieve all routes of a GUID (or ID4N)',
  })
  .input(
    z.object({
      id4n: z.string(),
      type: z.string(),
      organizationId: z.string().exactOptional(),
      interpolate: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(z.array(RouteSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SearchGuids = os
  .route({
    method: 'GET',
    path: '/api/v1/search/guids',
    tags: ['Alias'],
    summary: 'Search for GUIDs by alias',
  })
  .input(
    z.object({
      alias: z.string(),
      aliasType: z.enum([
        'gtin',
        'article',
        'mapp',
        'item',
        'rfid',
        'tracking',
        'eclass',
        'unspsc',
        'product',
        'material',
        'reference',
      ]),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedResponseOfGuidSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SearchGuidsAliasesTypes = os
  .route({
    method: 'GET',
    path: '/api/v1/search/guids/aliases/types',
    tags: ['Alias'],
    summary: 'List all supported alias types',
    description:
      'Retrieve this list to find out all alias types to use with alias search and change operations',
  })
  .output(
    z.array(
      z.enum([
        'gtin',
        'article',
        'mapp',
        'item',
        'rfid',
        'tracking',
        'eclass',
        'unspsc',
        'product',
        'material',
        'reference',
      ]),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1TransfersId4nReceiveInfo = os
  .route({
    method: 'PUT',
    path: '/api/v1/transfers/{id4n}/receiveInfo',
    tags: ['Transfer'],
    summary:
      'Transfer a GUID or collection, obtaining it (i.e. becoming the holder) and if allowed also taking ownership',
    description:
      'Taking ownership can be forbidden by a previous owner. See methods prepare and getInfo',
  })
  .input(
    z.object({
      id4n: z.string(),
      organizationId: z
        .string()
        .meta({
          description:
            'Organization to take the ownership of the ID. If the sender chose to keep the ownership, this organization becomes the holder. Otherwise, it becomes the new owner.',
          examples: ['de.id4i'],
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TransfersId4nSendInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/transfers/{id4n}/sendInfo',
    tags: ['Transfer'],
    summary: 'Show transfer preparation information',
  })
  .input(z.object({ id4n: z.string() }))
  .output(TransferSendInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1TransfersId4nSendInfo = os
  .route({
    method: 'PUT',
    path: '/api/v1/transfers/{id4n}/sendInfo',
    tags: ['Transfer'],
    summary: 'Prepare an object for transfer',
  })
  .input(
    z.object({
      id4n: z.string(),
      holderOrganizationId: z
        .string()
        .meta({
          description: 'The current holder of the object',
          examples: ['de.id4i'],
          readOnly: true,
        })
        .exactOptional(),
      keepOwnership: z
        .boolean()
        .meta({
          description: 'Keep the public ownership while transferring the object',
          examples: [true],
        }),
      openForClaims: z
        .boolean()
        .meta({
          description:
            'Allow anyone who knows (or can scan) the ID4N to claim ownership of this object',
          examples: [false],
        }),
      ownerOrganizationId: z
        .string()
        .meta({
          description: 'The current publicly visible owner of the object',
          examples: ['de.bluerain'],
          readOnly: true,
        })
        .exactOptional(),
      recipientOrganizationIds: z
        .array(z.string())
        .meta({
          description: 'Allow only these organizations to obtain this object',
          examples: [['de.acme', 'com.porsche', 'de.bluerain']],
        }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UserOrganizations = os
  .route({
    method: 'GET',
    path: '/api/v1/user/organizations',
    tags: ['Accounts', 'Organizations'],
    summary: 'Retrieve organizations of user',
  })
  .input(
    z.object({
      role: z.string().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedResponseOfOrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Users = os
  .route({ method: 'GET', path: '/api/v1/users', tags: ['Accounts'], summary: 'Find users' })
  .input(
    z.object({
      usernamePrefix: z.string().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(PaginatedResponseOfUserPresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersUsername = os
  .route({
    method: 'GET',
    path: '/api/v1/users/{username}',
    tags: ['Accounts'],
    summary: 'Find by username',
  })
  .input(z.object({ username: z.string() }))
  .output(UserPresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
