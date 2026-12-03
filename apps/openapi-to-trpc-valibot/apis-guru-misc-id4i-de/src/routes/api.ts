import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Apikeys: t.procedure
    .input(
      v.partial(
        v.object({
          organizationId: v.string(),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(PaginatedResponseOfApiKeyPresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Apikeys: t.procedure
    .input(ApiKeyCreationRequestSchema)
    .output(ApiKeyPresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApikeysPrivileges: t.procedure
    .input(
      v.partial(
        v.object({
          id4nConcerning: v.boolean(),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(PaginatedResponseOfApiKeyPrivilegeInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApikeysKey: t.procedure
    .input(v.object({ key: v.string() }))
    .output(ApiKeyPresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApikeysKey: t.procedure
    .input(
      v.object({
        key: v.string(),
        active: v.optional(v.boolean()),
        newLabel: v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(50)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApikeysKey: t.procedure.input(v.object({ key: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ApikeysKeyPrivileges: t.procedure
    .input(
      v.object({
        key: v.string(),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PaginatedResponseOfApiKeyPrivilegeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApikeysKeyPrivileges: t.procedure
    .input(v.object({ key: v.string(), privilege: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApikeysKeyPrivileges: t.procedure
    .input(v.object({ key: v.string(), privilege: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApikeysKeyPrivilegesPrivilegeId4ns: t.procedure
    .input(
      v.object({
        key: v.string(),
        privilege: v.string(),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PaginatedResponseOfId4nPresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApikeysKeyPrivilegesPrivilegeId4ns: t.procedure
    .input(
      v.object({
        key: v.string(),
        privilege: v.string(),
        id4ns: v.optional(v.pipe(v.array(v.string()), v.description('A list of id4ns.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApikeysKeyPrivilegesPrivilegeId4ns: t.procedure
    .input(
      v.object({
        key: v.string(),
        privilege: v.string(),
        id4ns: v.optional(v.pipe(v.array(v.string()), v.description('A list of id4ns.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingOrganizationId: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        fromDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(ServiceCostsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingOrganizationIdPositions: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        fromDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(v.array(BillingPositionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChangelogOrganizationOrganizationId: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        messageMimeType: v.optional(v.string(), 'text/mustache'),
        fromDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PaginatedResponseOfChangeLogEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Collections: t.procedure
    .input(CreateCollectionRequestSchema)
    .output(Id4nSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CollectionsId4n: t.procedure
    .input(v.object({ id4n: v.string() }))
    .output(GuidCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CollectionsId4n: t.procedure.input(v.object({ id4n: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV1CollectionsId4n: t.procedure
    .input(
      v.object({
        id4n: v.string(),
        createdTimestamp: v.optional(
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
            v.description('The UTC unix timestamp of when this collection has been created'),
            v.metadata({ readOnly: true }),
          ),
        ),
        holderOrganizationId: v.optional(
          v.pipe(
            v.string(),
            v.description('Organization namespace of the holder of the collection'),
          ),
        ),
        label: v.optional(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(128))),
        ownerOrganizationId: v.optional(
          v.pipe(
            v.string(),
            v.description('Organization namespace of the collection owner'),
            v.metadata({ readOnly: true }),
          ),
        ),
        physicalState: v.optional(
          v.pipe(
            v.picklist(['UNATTACHED', 'ATTACHED', 'DETACHED']),
            v.description('Physical attachment state of the collection'),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION']),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CollectionsId4nElements: t.procedure
    .input(
      v.object({
        id4n: v.string(),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        organizationId: v.optional(v.string()),
      }),
    )
    .output(PaginatedResponseOfGuidSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CollectionsId4nElements: t.procedure
    .input(
      v.object({
        id4n: v.string(),
        id4ns: v.optional(v.pipe(v.array(v.string()), v.description('A list of id4ns.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CollectionsId4nElements: t.procedure
    .input(
      v.object({
        id4n: v.string(),
        id4ns: v.optional(v.pipe(v.array(v.string()), v.description('A list of id4ns.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Countries: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(PaginatedResponseOfCountrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsId4n: t.procedure
    .input(
      v.object({
        id4n: v.string(),
        owner: v.optional(v.string()),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PaginatedResponseOfDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsId4nOrganizationId: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        id4n: v.string(),
        owner: v.optional(v.string()),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PaginatedResponseOfDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DocumentsId4nOrganizationId: t.procedure
    .input(v.object({ organizationId: v.string(), id4n: v.string() }))
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DocumentsId4nOrganizationId: t.procedure
    .input(v.object({ organizationId: v.string(), id4n: v.string() }))
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsId4nOrganizationIdFileName: t.procedure
    .input(v.object({ organizationId: v.string(), id4n: v.string(), fileName: v.string() }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DocumentsId4nOrganizationIdFileName: t.procedure
    .input(v.object({ organizationId: v.string(), id4n: v.string(), fileName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsId4nOrganizationIdFileNameMetadata: t.procedure
    .input(v.object({ organizationId: v.string(), id4n: v.string(), fileName: v.string() }))
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1DocumentsId4nOrganizationIdFileNameMetadata: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        id4n: v.string(),
        fileName: v.string(),
        filename: v.optional(
          v.pipe(
            v.string(),
            v.description('File Name'),
            v.metadata({ examples: ['publicInfo.pdf'] }),
          ),
        ),
        mimeType: v.optional(
          v.pipe(v.string(), v.description('Mime Type'), v.metadata({ examples: ['text/plain'] })),
        ),
        visibility: v.optional(VisibilityUpdateSchema),
      }),
    )
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Guids: t.procedure
    .input(CreateGuidRequestSchema)
    .output(ListOfId4nsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GuidsWithoutCollection: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PaginatedResponseOfGuidSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GuidsId4n: t.procedure
    .input(v.object({ id4n: v.string(), organizationId: v.optional(v.string()) }))
    .output(GuidSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1GuidsId4n: t.procedure
    .input(
      v.object({
        id4n: v.string(),
        createdTimestamp: v.optional(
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
            v.description('The UTC unix timestamp of when this GUID has been created'),
            v.metadata({ examples: [1517232722], readOnly: true }),
          ),
        ),
        holderOrganizationId: v.optional(
          v.pipe(
            v.string(),
            v.description('Organization namespace of the GUID holder'),
            v.metadata({ readOnly: true }),
          ),
        ),
        ownerOrganizationId: v.optional(
          v.pipe(
            v.string(),
            v.description('Organization namespace of the GUID owner'),
            v.metadata({ readOnly: true }),
          ),
        ),
        physicalState: v.optional(
          v.pipe(
            v.picklist(['UNATTACHED', 'ATTACHED', 'DETACHED']),
            v.description('Physical attachment state of the GUID'),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('The properties of the organization'),
            v.metadata({ examples: ['de.example'], readOnly: true }),
          ),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistoryId4n: t.procedure
    .input(
      v.object({
        id4n: v.string(),
        includePrivate: v.optional(v.boolean(), true),
        organization: v.optional(v.string()),
        type: v.optional(
          v.union([
            v.literal('CREATED'),
            v.literal('DESTROYED'),
            v.literal('RECYCLED'),
            v.literal('SHIPMENT_PREPARED'),
            v.literal('STORED'),
            v.literal('RETRIEVED_FROM_STORAGE'),
            v.literal('PACKAGED'),
            v.literal('DISPATCHED'),
            v.literal('RECEIVED'),
            v.literal('DELIVERY_REFUSED'),
            v.literal('REPROCESSING_STARTED'),
            v.literal('REPROCESSING_STEP_STARTED'),
            v.literal('REPROCESSING_STEP_CANCELLED'),
            v.literal('REPROCESSING_STEP_FINISHED'),
            v.literal('REPROCESSING_CANCELLED'),
            v.literal('REPROCESSING_FINISHED'),
            v.literal('DISASSEMBLED'),
            v.literal('MAINTENANCE_STARTED'),
            v.literal('MAINTENANCE_STEP_STARTED'),
            v.literal('MAINTENANCE_STEP_CANCELLED'),
            v.literal('MAINTENANCE_STEP_FINISHED'),
            v.literal('MAINTENANCE_CANCELLED'),
            v.literal('MAINTENANCE_FINISHED'),
            v.literal('PRODUCTION_STARTED'),
            v.literal('PRODUCTION_CANCELLED'),
            v.literal('PRODUCTION_FINISHED'),
            v.literal('PRODUCTION_STEP_STARTED'),
            v.literal('PRODUCTION_STEP_CANCELLED'),
            v.literal('PRODUCTION_STEP_FINISHED'),
            v.literal('QUALITY_CHECK_PERFORMED'),
          ]),
        ),
        qualifier: v.optional(v.array(v.string())),
        fromDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PaginatedResponseOfHistoryItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1HistoryId4n: t.procedure
    .input(
      v.object({
        id4n: v.string(),
        additionalProperties: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('History items custom additional properties'),
          ),
        ),
        organizationId: v.pipe(
          v.string(),
          v.description('Originator of the history item'),
          v.metadata({ examples: ['org.acme'] }),
        ),
        ownerOrganizationId: v.optional(
          v.pipe(
            v.string(),
            v.description('Owner of the history item'),
            v.metadata({ examples: ['de.bluerain'], readOnly: true }),
          ),
        ),
        sequenceId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Forms the primary key of the history item together with the GUID and the organizationId',
            ),
            v.metadata({ examples: [9784], readOnly: true }),
          ),
        ),
        timestamp: v.optional(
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
            v.description('History item timestamp'),
            v.metadata({ examples: [1517232722], readOnly: true }),
          ),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('Type of the history item'),
          v.metadata({ examples: ['DISPATCHED'] }),
        ),
        visibility: v.optional(VisibilitySchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistoryId4nOrganizationId: t.procedure
    .input(
      v.object({
        id4n: v.string(),
        organizationId: v.string(),
        includePrivate: v.optional(v.boolean(), true),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PaginatedResponseOfHistoryItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistoryId4nOrganizationIdSequenceId: t.procedure
    .input(
      v.object({
        id4n: v.string(),
        organizationId: v.string(),
        sequenceId: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(HistoryItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1HistoryId4nOrganizationIdSequenceId: t.procedure
    .input(
      v.object({
        id4n: v.string(),
        organizationId: v.string(),
        sequenceId: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        visibility: v.optional(VisibilitySchema),
      }),
    )
    .output(HistoryItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1HistoryId4nOrganizationIdSequenceIdVisibility: t.procedure
    .input(
      v.object({
        id4n: v.string(),
        organizationId: v.string(),
        sequenceId: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        public: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Document is publicly readable (if ID4N is owned by the same organization)',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        sharedOrganizationIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Document is readable by these organizations (independend of ID4N ownership)',
            ),
            v.metadata({ examples: [['de.acme', 'com.porsche', 'de.bluerain']] }),
          ),
        ),
      }),
    )
    .output(HistoryItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Id4nsId4n: t.procedure
    .input(v.object({ id4n: v.string(), organizationId: v.optional(v.string()) }))
    .output(Id4nPresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Id4nsId4nAlias: t.procedure
    .input(v.object({ id4n: v.string() }))
    .output(v.record(v.string(), v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Id4nsId4nAliasAliasType: t.procedure
    .input(
      v.object({
        id4n: v.string(),
        aliasType: v.picklist([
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
        alias: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('An alias'),
          v.metadata({ examples: ['alias'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Id4nsId4nAliasAliasType: t.procedure
    .input(
      v.object({
        id4n: v.string(),
        aliasType: v.picklist([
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Id4nsId4nCollections: t.procedure
    .input(
      v.object({
        id4n: v.string(),
        organizationId: v.optional(v.string()),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PaginatedResponseOfGuidCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Id4nsId4nProperties: t.procedure
    .input(v.object({ id4n: v.string(), organizationId: v.optional(v.string()) }))
    .output(v.record(v.string(), v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Id4nsId4nProperties: t.procedure
    .input(v.object({ id4n: v.string(), organizationId: v.string(), body: v.array(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1Id4nsId4nProperties: t.procedure
    .input(
      v.object({
        id4n: v.string(),
        organizationId: v.string(),
        body: v.record(v.string(), v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ImportGs1: t.procedure.input(ImportGS1CodesRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Info: t.procedure.output(AppInfoPresentationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1MicrostorageId4nOrganization: t.procedure
    .input(v.object({ organization: v.string(), id4n: v.string() }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MicrostorageId4nOrganization: t.procedure
    .input(v.object({ organization: v.string(), id4n: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MultipleId4nsProperties: t.procedure
    .input(v.object({ id4ns: v.array(v.string()), organizationId: v.optional(v.string()) }))
    .output(ListOfId4nPropertiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Organizations: t.procedure
    .input(OrganizationSchema)
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationId: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrganizationsOrganizationId: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(254)),
            v.description('The name of the organization'),
            v.metadata({ examples: ['ACME Inc.'] }),
          ),
        ),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrganizationsOrganizationId: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdAddressesBilling: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(OrganizationAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrganizationsOrganizationIdAddressesBilling: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        city: v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(99)),
          v.metadata({ examples: ['MyCity'] }),
        ),
        companyName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(254)),
            v.metadata({ examples: ['ACME Inc.'] }),
          ),
        ),
        countryCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2)),
          v.description('The ISO 3166 two-letter country code'),
          v.metadata({ examples: ['DE'] }),
        ),
        countryName: v.optional(
          v.pipe(
            v.string(),
            v.description('The country name'),
            v.metadata({ examples: ['Germany'], readOnly: true }),
          ),
        ),
        firstname: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
          v.metadata({ examples: ['Max'] }),
        ),
        lastname: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
          v.metadata({ examples: ['Muster'] }),
        ),
        postCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(40)),
          v.metadata({ examples: [12345] }),
        ),
        street: v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(254)),
          v.metadata({ examples: ['Examplestreet 1'] }),
        ),
        telephone: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(99)),
            v.description('The telephone number e.g.'),
            v.metadata({ examples: ['+49 8088 12345'] }),
          ),
        ),
      }),
    )
    .output(OrganizationAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrganizationsOrganizationIdAddressesBilling: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdAddressesDefault: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(OrganizationAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrganizationsOrganizationIdAddressesDefault: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        city: v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(99)),
          v.metadata({ examples: ['MyCity'] }),
        ),
        companyName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(254)),
            v.metadata({ examples: ['ACME Inc.'] }),
          ),
        ),
        countryCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(2)),
          v.description('The ISO 3166 two-letter country code'),
          v.metadata({ examples: ['DE'] }),
        ),
        countryName: v.optional(
          v.pipe(
            v.string(),
            v.description('The country name'),
            v.metadata({ examples: ['Germany'], readOnly: true }),
          ),
        ),
        firstname: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
          v.metadata({ examples: ['Max'] }),
        ),
        lastname: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
          v.metadata({ examples: ['Muster'] }),
        ),
        postCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(40)),
          v.metadata({ examples: [12345] }),
        ),
        street: v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(254)),
          v.metadata({ examples: ['Examplestreet 1'] }),
        ),
        telephone: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(99)),
            v.description('The telephone number e.g.'),
            v.metadata({ examples: ['+49 8088 12345'] }),
          ),
        ),
      }),
    )
    .output(OrganizationAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdCollections: t.procedure
    .input(
      v.object({
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        organizationId: v.string(),
        type: v.optional(
          v.picklist(['ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION']),
        ),
        label: v.optional(v.string()),
        labelPrefix: v.optional(v.string()),
        property: v.optional(v.array(v.string())),
      }),
    )
    .output(PaginatedResponseOfGuidCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrganizationsOrganizationIdLogo: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(PublicImagePresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrganizationsOrganizationIdLogo: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdMessaging: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(QueuePresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1OrganizationsOrganizationIdMessaging: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If this value is set to false the queue will be deleted.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['<default>'] }))),
        purgeQueue: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Set this value to true if you want to purge the queue.'),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrganizationsOrganizationIdMessagingEnqueueCustomMessage: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        data: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Custom data in a map. You may use JSON content'),
          v.metadata({ examples: ['x = y'] }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name of the message (organisation specific)'),
          v.metadata({ examples: ['<event name>'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdPartner: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PaginatedResponseOfPartnerOrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrganizationsOrganizationIdPartner: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrganizationsOrganizationIdPartner: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdPrivileges: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdRoles: t.procedure
    .input(
      v.object({
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        organizationId: v.string(),
      }),
    )
    .output(PaginatedResponseOfUserRolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdUsers: t.procedure
    .input(
      v.object({
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        organizationId: v.string(),
      }),
    )
    .output(PaginatedResponseOfUserPresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrganizationsOrganizationIdUsersInvite: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        invitations: v.array(OrganizationUserInvitationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdUsersUsernameRoles: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        username: v.string(),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PaginatedResponseOfstringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrganizationsOrganizationIdUsersUsernameRoles: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        username: v.string(),
        roles: v.optional(v.array(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrganizationsOrganizationIdUsersUsernameRoles: t.procedure
    .input(
      v.object({
        organizationId: v.string(),
        username: v.string(),
        roles: v.optional(v.array(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicDocumentsId4n: t.procedure
    .input(
      v.object({
        organizationId: v.optional(v.string()),
        id4n: v.string(),
        owner: v.optional(v.string()),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PaginatedResponseOfDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicDocumentsId4nOrganizationIdFileName: t.procedure
    .input(v.object({ organizationId: v.string(), id4n: v.string(), fileName: v.string() }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicDocumentsId4nOrganizationIdFileNameMetadata: t.procedure
    .input(v.object({ organizationId: v.string(), id4n: v.string(), fileName: v.string() }))
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicHistoryId4n: t.procedure
    .input(
      v.object({
        id4n: v.string(),
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PaginatedResponseOfHistoryItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicImageImageID: t.procedure
    .input(v.object({ imageID: v.string() }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicOrganizationsOrganizationId: t.procedure
    .input(v.object({ organizationId: v.string() }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicRoutesId4n: t.procedure
    .input(
      v.object({
        id4n: v.string(),
        type: v.optional(v.string(), 'web'),
        interpolate: v.optional(v.boolean(), true),
      }),
    )
    .output(v.array(RouteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Roles: t.procedure
    .input(
      v.partial(
        v.object({
          privilege: v.string(),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(PaginatedResponseOfRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoutingfilesId4n: t.procedure
    .input(v.object({ id4n: v.string(), organizationId: v.optional(v.string()) }))
    .output(RoutingFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RoutingfilesId4n: t.procedure
    .input(
      v.object({
        id4n: v.string(),
        organizationId: v.optional(v.string()),
        routing: RoutingFileSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoutingfilesId4nRouteType: t.procedure
    .input(
      v.object({
        id4n: v.string(),
        type: v.string(),
        privateRoutes: v.optional(v.boolean(), true),
        publicRoutes: v.optional(v.boolean(), true),
        interpolate: v.optional(v.boolean(), true),
      }),
    )
    .output(RouteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoutingfilesId4nRoutesType: t.procedure
    .input(
      v.object({
        id4n: v.string(),
        type: v.string(),
        organizationId: v.optional(v.string()),
        interpolate: v.optional(v.boolean(), true),
      }),
    )
    .output(v.array(RouteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchGuids: t.procedure
    .input(
      v.object({
        alias: v.string(),
        aliasType: v.picklist([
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
        offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(PaginatedResponseOfGuidSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchGuidsAliasesTypes: t.procedure
    .output(
      v.array(
        v.picklist([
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TransfersId4nReceiveInfo: t.procedure
    .input(
      v.object({
        id4n: v.string(),
        organizationId: v.pipe(
          v.string(),
          v.description(
            'Organization to take the ownership of the ID. If the sender chose to keep the ownership, this organization becomes the holder. Otherwise, it becomes the new owner.',
          ),
          v.metadata({ examples: ['de.id4i'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TransfersId4nSendInfo: t.procedure
    .input(v.object({ id4n: v.string() }))
    .output(TransferSendInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TransfersId4nSendInfo: t.procedure
    .input(
      v.object({
        id4n: v.string(),
        holderOrganizationId: v.optional(
          v.pipe(
            v.string(),
            v.description('The current holder of the object'),
            v.metadata({ examples: ['de.id4i'], readOnly: true }),
          ),
        ),
        keepOwnership: v.pipe(
          v.boolean(),
          v.description('Keep the public ownership while transferring the object'),
          v.metadata({ examples: [true] }),
        ),
        openForClaims: v.pipe(
          v.boolean(),
          v.description(
            'Allow anyone who knows (or can scan) the ID4N to claim ownership of this object',
          ),
          v.metadata({ examples: [false] }),
        ),
        ownerOrganizationId: v.optional(
          v.pipe(
            v.string(),
            v.description('The current publicly visible owner of the object'),
            v.metadata({ examples: ['de.bluerain'], readOnly: true }),
          ),
        ),
        recipientOrganizationIds: v.pipe(
          v.array(v.string()),
          v.description('Allow only these organizations to obtain this object'),
          v.metadata({ examples: [['de.acme', 'com.porsche', 'de.bluerain']] }),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UserOrganizations: t.procedure
    .input(
      v.partial(
        v.object({
          role: v.string(),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(PaginatedResponseOfOrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Users: t.procedure
    .input(
      v.partial(
        v.object({
          usernamePrefix: v.string(),
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(PaginatedResponseOfUserPresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersUsername: t.procedure
    .input(v.object({ username: v.string() }))
    .output(UserPresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
