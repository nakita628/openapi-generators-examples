import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'organizationId?': type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      'id4nConcerning?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ key: type('string') }))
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
    type({
      key: type('string'),
      'active?': type('boolean'),
      newLabel: type('string')
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
  .input(type({ key: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ApikeysKeyPrivileges = os
  .route({
    method: 'GET',
    path: '/api/v1/apikeys/{key}/privileges',
    tags: ['Api Keys'],
    summary: 'List privileges',
  })
  .input(
    type({
      key: type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ key: type('string'), privilege: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ApikeysKeyPrivileges = os
  .route({
    method: 'DELETE',
    path: '/api/v1/apikeys/{key}/privileges',
    tags: ['Api Keys'],
    summary: 'Remove privilege',
  })
  .input(type({ key: type('string'), privilege: type('string') }))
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
    type({
      key: type('string'),
      privilege: type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      key: type('string'),
      privilege: type('string'),
      'id4ns?': type('string[]').describe('A list of id4ns.'),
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
    type({
      key: type('string'),
      privilege: type('string'),
      'id4ns?': type('string[]').describe('A list of id4ns.'),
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
    type({
      organizationId: type('string'),
      'fromDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'toDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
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
    type({
      organizationId: type('string'),
      'fromDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'toDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(type(BillingPositionSchema).array())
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
    type({
      organizationId: type('string'),
      'messageMimeType?': type('string'),
      'fromDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'toDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ id4n: type('string') }))
  .output(GuidCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CollectionsId4n = os
  .route({
    method: 'DELETE',
    path: '/api/v1/collections/{id4n}',
    tags: ['Collections'],
    summary: 'Delete collection',
  })
  .input(type({ id4n: type('string') }))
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
    type({
      id4n: type('string'),
      'createdTimestamp?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The UTC unix timestamp of when this collection has been created'),
      'holderOrganizationId?': type('string').describe(
        'Organization namespace of the holder of the collection',
      ),
      'label?': type('string')
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'ownerOrganizationId?': type('string').describe(
        'Organization namespace of the collection owner',
      ),
      'physicalState?': type("'UNATTACHED' | 'ATTACHED' | 'DETACHED'").describe(
        'Physical attachment state of the collection',
      ),
      'type?': type("'ROUTING_COLLECTION' | 'LOGISTIC_COLLECTION' | 'LABELLED_COLLECTION'"),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CollectionsId4nElements = os
  .route({
    method: 'GET',
    path: '/api/v1/collections/{id4n}/elements',
    tags: ['Collections'],
    summary: 'List contents of the collection',
  })
  .input(
    type({
      id4n: type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'organizationId?': type('string'),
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
  .input(type({ id4n: type('string'), 'id4ns?': type('string[]').describe('A list of id4ns.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1CollectionsId4nElements = os
  .route({
    method: 'DELETE',
    path: '/api/v1/collections/{id4n}/elements',
    tags: ['Collections'],
    summary: 'Remove elements from collection',
  })
  .input(type({ id4n: type('string'), 'id4ns?': type('string[]').describe('A list of id4ns.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Countries = os
  .route({
    method: 'GET',
    path: '/api/v1/countries',
    tags: ['Organizations'],
    summary: 'List countries',
  })
  .input(
    type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id4n: type('string'),
      'owner?': type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      organizationId: type('string'),
      id4n: type('string'),
      'owner?': type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ organizationId: type('string'), id4n: type('string') }))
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
  .input(type({ organizationId: type('string'), id4n: type('string') }))
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DocumentsId4nOrganizationIdFileName = os
  .route({
    method: 'GET',
    path: '/api/v1/documents/{id4n}/{organizationId}/{fileName}',
    tags: ['Storage'],
    summary: 'Read document contents',
  })
  .input(type({ organizationId: type('string'), id4n: type('string'), fileName: type('string') }))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1DocumentsId4nOrganizationIdFileName = os
  .route({
    method: 'DELETE',
    path: '/api/v1/documents/{id4n}/{organizationId}/{fileName}',
    tags: ['Storage'],
    summary: 'Delete a document',
  })
  .input(type({ organizationId: type('string'), id4n: type('string'), fileName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DocumentsId4nOrganizationIdFileNameMetadata = os
  .route({
    method: 'GET',
    path: '/api/v1/documents/{id4n}/{organizationId}/{fileName}/metadata',
    tags: ['Storage'],
    summary: 'Retrieve a document (meta-data only, no content)',
  })
  .input(type({ organizationId: type('string'), id4n: type('string'), fileName: type('string') }))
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
    type({
      organizationId: type('string'),
      id4n: type('string'),
      fileName: type('string'),
      'filename?': type('string').describe('File Name'),
      'mimeType?': type('string').describe('Mime Type'),
      'visibility?': VisibilityUpdateSchema,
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
    type({
      organizationId: type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ id4n: type('string'), 'organizationId?': type('string') }))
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
    type({
      id4n: type('string'),
      'createdTimestamp?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The UTC unix timestamp of when this GUID has been created'),
      'holderOrganizationId?': type('string').describe('Organization namespace of the GUID holder'),
      'ownerOrganizationId?': type('string').describe('Organization namespace of the GUID owner'),
      'physicalState?': type("'UNATTACHED' | 'ATTACHED' | 'DETACHED'").describe(
        'Physical attachment state of the GUID',
      ),
      'properties?': type({ '[string]': 'string' }).describe('The properties of the organization'),
    }),
  )
  .output(type({}))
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
    type({
      id4n: type('string'),
      'includePrivate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'organization?': type('string'),
      'type?': type.enumerated(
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
      ),
      'qualifier?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'fromDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'toDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id4n: type('string'),
      'additionalProperties?': type({ '[string]': 'string' }).describe(
        'History items custom additional properties',
      ),
      organizationId: type('string').describe('Originator of the history item'),
      'ownerOrganizationId?': type('string').describe('Owner of the history item'),
      'sequenceId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Forms the primary key of the history item together with the GUID and the organizationId',
      ),
      'timestamp?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('History item timestamp'),
      type: type
        .enumerated(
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
        )
        .describe('Type of the history item'),
      'visibility?': VisibilitySchema,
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
    type({
      id4n: type('string'),
      organizationId: type('string'),
      'includePrivate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id4n: type('string'),
      organizationId: type('string'),
      sequenceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id4n: type('string'),
      organizationId: type('string'),
      sequenceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'visibility?': VisibilitySchema,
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
    type({
      id4n: type('string'),
      organizationId: type('string'),
      sequenceId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'public?': type('boolean').describe(
        'Document is publicly readable (if ID4N is owned by the same organization)',
      ),
      'sharedOrganizationIds?': type('string[]').describe(
        'Document is readable by these organizations (independend of ID4N ownership)',
      ),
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
  .input(type({ id4n: type('string'), 'organizationId?': type('string') }))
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
  .input(type({ id4n: type('string') }))
  .output(type({ '[string]': 'string' }))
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
    type({
      id4n: type('string'),
      aliasType: type(
        "'gtin' | 'article' | 'mapp' | 'item' | 'rfid' | 'tracking' | 'eclass' | 'unspsc' | 'product' | 'material' | 'reference'",
      ),
      alias: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('An alias'),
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
    type({
      id4n: type('string'),
      aliasType: type(
        "'gtin' | 'article' | 'mapp' | 'item' | 'rfid' | 'tracking' | 'eclass' | 'unspsc' | 'product' | 'material' | 'reference'",
      ),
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
    type({
      id4n: type('string'),
      'organizationId?': type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ id4n: type('string'), 'organizationId?': type('string') }))
  .output(type({ '[string]': 'string' }))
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
  .input(type({ id4n: type('string'), organizationId: type('string') }))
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
  .input(type({ id4n: type('string'), organizationId: type('string') }))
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
  .input(type({ organization: type('string'), id4n: type('string') }))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1MicrostorageId4nOrganization = os
  .route({
    method: 'PUT',
    path: '/api/v1/microstorage/{id4n}/{organization}',
    tags: ['Storage'],
    summary: 'Write data to microstorage',
  })
  .input(type({ organization: type('string'), id4n: type('string') }))
  .output(type({}))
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
    type({
      id4ns: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'organizationId?': type('string'),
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
  .input(type({ organizationId: type('string') }))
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
    type({
      organizationId: type('string'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
        .describe('The name of the organization'),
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
  .input(type({ organizationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrganizationsOrganizationIdAddressesBilling = os
  .route({
    method: 'GET',
    path: '/api/v1/organizations/{organizationId}/addresses/billing',
    tags: ['Organizations'],
    summary: 'Retrieve billing address',
  })
  .input(type({ organizationId: type('string') }))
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
    type({
      organizationId: type('string'),
      city: type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 99 || ctx.mustBe('at most 99 characters')),
      'companyName?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
      countryCode: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
        .describe('The ISO 3166 two-letter country code'),
      'countryName?': type('string').describe('The country name'),
      firstname: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      lastname: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      postCode: type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      street: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
      'telephone?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 99 || ctx.mustBe('at most 99 characters'))
        .describe('The telephone number e.g.'),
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
  .input(type({ organizationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrganizationsOrganizationIdAddressesDefault = os
  .route({
    method: 'GET',
    path: '/api/v1/organizations/{organizationId}/addresses/default',
    tags: ['Organizations'],
    summary: 'Retrieve address',
  })
  .input(type({ organizationId: type('string') }))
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
    type({
      organizationId: type('string'),
      city: type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 99 || ctx.mustBe('at most 99 characters')),
      'companyName?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
      countryCode: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
        .describe('The ISO 3166 two-letter country code'),
      'countryName?': type('string').describe('The country name'),
      firstname: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      lastname: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      postCode: type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      street: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters')),
      'telephone?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 99 || ctx.mustBe('at most 99 characters'))
        .describe('The telephone number e.g.'),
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
    type({
      organizationId: type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': type("'ROUTING_COLLECTION' | 'LOGISTIC_COLLECTION' | 'LABELLED_COLLECTION'"),
      'label?': type('string'),
      'labelPrefix?': type('string'),
      'property?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
  .input(type({ organizationId: type('string') }))
  .output(PublicImagePresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrganizationsOrganizationIdLogo = os
  .route({
    method: 'DELETE',
    path: '/api/v1/organizations/{organizationId}/logo',
    tags: ['Organizations'],
    summary: 'Delete organization logo',
  })
  .input(type({ organizationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrganizationsOrganizationIdMessaging = os
  .route({
    method: 'GET',
    path: '/api/v1/organizations/{organizationId}/messaging',
    tags: ['Messaging'],
  })
  .input(type({ organizationId: type('string') }))
  .output(QueuePresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1OrganizationsOrganizationIdMessaging = os
  .route({
    method: 'PATCH',
    path: '/api/v1/organizations/{organizationId}/messaging',
    tags: ['Messaging'],
  })
  .input(
    type({
      organizationId: type('string'),
      'active?': type('boolean').describe(
        'If this value is set to false the queue will be deleted.',
      ),
      'id?': type('string'),
      'purgeQueue?': type('boolean').describe(
        'Set this value to true if you want to purge the queue.',
      ),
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
    type({
      organizationId: type('string'),
      data: type({ '[string]': 'string' }).describe(
        'Custom data in a map. You may use JSON content',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the message (organisation specific)'),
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
    type({
      organizationId: type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ organizationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1OrganizationsOrganizationIdPartner = os
  .route({
    method: 'DELETE',
    path: '/api/v1/organizations/{organizationId}/partner',
    tags: ['Organizations'],
    summary: 'Remove partner',
    description: 'Removing a partner organization',
  })
  .input(type({ organizationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1OrganizationsOrganizationIdPrivileges = os
  .route({
    method: 'GET',
    path: '/api/v1/organizations/{organizationId}/privileges',
    tags: ['Organizations'],
    summary: 'List my privileges',
    description: 'Listing all privileges of the current user/APIKey of the specified organization.',
  })
  .input(type({ organizationId: type('string') }))
  .output(type('string[]'))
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
    type({
      organizationId: type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      organizationId: type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      organizationId: type('string'),
      invitations: type(OrganizationUserInvitationSchema).array(),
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
    type({
      organizationId: type('string'),
      username: type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({ organizationId: type('string'), username: type('string'), 'roles?': type('string[]') }),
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
    type({ organizationId: type('string'), username: type('string'), 'roles?': type('string[]') }),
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
    type({
      id4n: type('string'),
      'organizationId?': type('string'),
      'owner?': type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ organizationId: type('string'), id4n: type('string'), fileName: type('string') }))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PublicDocumentsId4nOrganizationIdFileNameMetadata = os
  .route({
    method: 'GET',
    path: '/api/v1/public/documents/{id4n}/{organizationId}/{fileName}/metadata',
    tags: ['Public Services', 'Storage'],
    summary: 'Retrieve a public document (meta-data only, no content)',
  })
  .input(type({ organizationId: type('string'), id4n: type('string'), fileName: type('string') }))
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
    type({
      id4n: type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ imageID: type('string') }))
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PublicOrganizationsOrganizationId = os
  .route({
    method: 'GET',
    path: '/api/v1/public/organizations/{organizationId}',
    tags: ['Public Services'],
    summary: 'Read public organization information',
  })
  .input(type({ organizationId: type('string') }))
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
    type({
      id4n: type('string'),
      type: type('string'),
      'interpolate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(RouteSchema).array())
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
    type({
      'privilege?': type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ id4n: type('string'), 'organizationId?': type('string') }))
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
    type({ id4n: type('string'), 'organizationId?': type('string'), routing: RoutingFileSchema }),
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
    type({
      id4n: type('string'),
      type: type('string'),
      'privateRoutes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'publicRoutes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'interpolate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      id4n: type('string'),
      type: type('string'),
      'organizationId?': type('string'),
      'interpolate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(RouteSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SearchGuids = os
  .route({
    method: 'GET',
    path: '/api/v1/search/guids',
    tags: ['Alias'],
    summary: 'Search for GUIDs by alias',
  })
  .input(
    type({
      alias: type('string'),
      aliasType: type(
        "'gtin' | 'article' | 'mapp' | 'item' | 'rfid' | 'tracking' | 'eclass' | 'unspsc' | 'product' | 'material' | 'reference'",
      ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type(
      "'gtin' | 'article' | 'mapp' | 'item' | 'rfid' | 'tracking' | 'eclass' | 'unspsc' | 'product' | 'material' | 'reference'",
    ).array(),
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
    type({
      id4n: type('string'),
      organizationId: type('string').describe(
        'Organization to take the ownership of the ID. If the sender chose to keep the ownership, this organization becomes the holder. Otherwise, it becomes the new owner.',
      ),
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
  .input(type({ id4n: type('string') }))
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
    type({
      id4n: type('string'),
      'holderOrganizationId?': type('string').describe('The current holder of the object'),
      keepOwnership: type('boolean').describe(
        'Keep the public ownership while transferring the object',
      ),
      openForClaims: type('boolean').describe(
        'Allow anyone who knows (or can scan) the ID4N to claim ownership of this object',
      ),
      'ownerOrganizationId?': type('string').describe(
        'The current publicly visible owner of the object',
      ),
      recipientOrganizationIds: type('string[]').describe(
        'Allow only these organizations to obtain this object',
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UserOrganizations = os
  .route({
    method: 'GET',
    path: '/api/v1/user/organizations',
    tags: ['Accounts', 'Organizations'],
    summary: 'Retrieve organizations of user',
  })
  .input(
    type({
      'role?': type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(PaginatedResponseOfOrganizationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Users = os
  .route({ method: 'GET', path: '/api/v1/users', tags: ['Accounts'], summary: 'Find users' })
  .input(
    type({
      'usernamePrefix?': type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ username: type('string') }))
  .output(UserPresentationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
