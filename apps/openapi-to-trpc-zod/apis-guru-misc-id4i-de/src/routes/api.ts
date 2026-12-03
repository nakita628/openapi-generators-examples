import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Apikeys: t.procedure
    .input(
      z.object({
        organizationId: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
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
      z.object({
        id4nConcerning: z.boolean().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PaginatedResponseOfApiKeyPrivilegeInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApikeysKey: t.procedure
    .input(z.object({ key: z.string() }))
    .output(ApiKeyPresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApikeysKey: t.procedure
    .input(
      z.object({
        key: z.string(),
        active: z.boolean().exactOptional(),
        newLabel: z.string().min(5).max(50),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApikeysKey: t.procedure.input(z.object({ key: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ApikeysKeyPrivileges: t.procedure
    .input(
      z.object({
        key: z.string(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PaginatedResponseOfApiKeyPrivilegeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApikeysKeyPrivileges: t.procedure
    .input(z.object({ key: z.string(), privilege: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApikeysKeyPrivileges: t.procedure
    .input(z.object({ key: z.string(), privilege: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApikeysKeyPrivilegesPrivilegeId4ns: t.procedure
    .input(
      z.object({
        key: z.string(),
        privilege: z.string(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PaginatedResponseOfId4nPresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApikeysKeyPrivilegesPrivilegeId4ns: t.procedure
    .input(
      z.object({
        key: z.string(),
        privilege: z.string(),
        id4ns: z.array(z.string()).meta({ description: 'A list of id4ns.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApikeysKeyPrivilegesPrivilegeId4ns: t.procedure
    .input(
      z.object({
        key: z.string(),
        privilege: z.string(),
        id4ns: z.array(z.string()).meta({ description: 'A list of id4ns.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingOrganizationId: t.procedure
    .input(
      z.object({
        organizationId: z.string(),
        fromDate: z.iso.datetime({ offset: true }).exactOptional(),
        toDate: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(ServiceCostsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingOrganizationIdPositions: t.procedure
    .input(
      z.object({
        organizationId: z.string(),
        fromDate: z.iso.datetime({ offset: true }).exactOptional(),
        toDate: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(BillingPositionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChangelogOrganizationOrganizationId: t.procedure
    .input(
      z.object({
        organizationId: z.string(),
        messageMimeType: z.string().default('text/mustache').exactOptional(),
        fromDate: z.iso.datetime({ offset: true }).exactOptional(),
        toDate: z.iso.datetime({ offset: true }).exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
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
    .input(z.object({ id4n: z.string() }))
    .output(GuidCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CollectionsId4n: t.procedure.input(z.object({ id4n: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiV1CollectionsId4n: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CollectionsId4nElements: t.procedure
    .input(
      z.object({
        id4n: z.string(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        organizationId: z.string().exactOptional(),
      }),
    )
    .output(PaginatedResponseOfGuidSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CollectionsId4nElements: t.procedure
    .input(
      z.object({
        id4n: z.string(),
        id4ns: z.array(z.string()).meta({ description: 'A list of id4ns.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CollectionsId4nElements: t.procedure
    .input(
      z.object({
        id4n: z.string(),
        id4ns: z.array(z.string()).meta({ description: 'A list of id4ns.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Countries: t.procedure
    .input(z.object({ offset: z.int32().exactOptional(), limit: z.int32().exactOptional() }))
    .output(PaginatedResponseOfCountrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsId4n: t.procedure
    .input(
      z.object({
        id4n: z.string(),
        owner: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PaginatedResponseOfDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsId4nOrganizationId: t.procedure
    .input(
      z.object({
        organizationId: z.string(),
        id4n: z.string(),
        owner: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PaginatedResponseOfDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DocumentsId4nOrganizationId: t.procedure
    .input(z.object({ organizationId: z.string(), id4n: z.string() }))
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DocumentsId4nOrganizationId: t.procedure
    .input(z.object({ organizationId: z.string(), id4n: z.string() }))
    .output(DocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsId4nOrganizationIdFileName: t.procedure
    .input(z.object({ organizationId: z.string(), id4n: z.string(), fileName: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DocumentsId4nOrganizationIdFileName: t.procedure
    .input(z.object({ organizationId: z.string(), id4n: z.string(), fileName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsId4nOrganizationIdFileNameMetadata: t.procedure
    .input(z.object({ organizationId: z.string(), id4n: z.string(), fileName: z.string() }))
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1DocumentsId4nOrganizationIdFileNameMetadata: t.procedure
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
      z.object({
        organizationId: z.string(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PaginatedResponseOfGuidSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GuidsId4n: t.procedure
    .input(z.object({ id4n: z.string(), organizationId: z.string().exactOptional() }))
    .output(GuidSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1GuidsId4n: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistoryId4n: t.procedure
    .input(
      z.object({
        id4n: z.string(),
        includePrivate: z.boolean().default(true).exactOptional(),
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
        qualifier: z.array(z.string()).exactOptional(),
        fromDate: z.iso.datetime({ offset: true }).exactOptional(),
        toDate: z.iso.datetime({ offset: true }).exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PaginatedResponseOfHistoryItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1HistoryId4n: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistoryId4nOrganizationId: t.procedure
    .input(
      z.object({
        id4n: z.string(),
        organizationId: z.string(),
        includePrivate: z.boolean().default(true).exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PaginatedResponseOfHistoryItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistoryId4nOrganizationIdSequenceId: t.procedure
    .input(z.object({ id4n: z.string(), organizationId: z.string(), sequenceId: z.int32() }))
    .output(HistoryItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1HistoryId4nOrganizationIdSequenceId: t.procedure
    .input(
      z.object({
        id4n: z.string(),
        organizationId: z.string(),
        sequenceId: z.int32(),
        visibility: VisibilitySchema.exactOptional(),
      }),
    )
    .output(HistoryItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1HistoryId4nOrganizationIdSequenceIdVisibility: t.procedure
    .input(
      z.object({
        id4n: z.string(),
        organizationId: z.string(),
        sequenceId: z.int32(),
        public: z
          .boolean()
          .meta({
            description:
              'Document is publicly readable (if ID4N is owned by the same organization)',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Id4nsId4n: t.procedure
    .input(z.object({ id4n: z.string(), organizationId: z.string().exactOptional() }))
    .output(Id4nPresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Id4nsId4nAlias: t.procedure
    .input(z.object({ id4n: z.string() }))
    .output(z.record(z.string(), z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Id4nsId4nAliasAliasType: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Id4nsId4nAliasAliasType: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Id4nsId4nCollections: t.procedure
    .input(
      z.object({
        id4n: z.string(),
        organizationId: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PaginatedResponseOfGuidCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Id4nsId4nProperties: t.procedure
    .input(z.object({ id4n: z.string(), organizationId: z.string().exactOptional() }))
    .output(z.record(z.string(), z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Id4nsId4nProperties: t.procedure
    .input(z.object({ id4n: z.string(), organizationId: z.string(), body: z.array(z.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1Id4nsId4nProperties: t.procedure
    .input(
      z.object({
        id4n: z.string(),
        organizationId: z.string(),
        body: z.record(z.string(), z.string()),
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
    .input(z.object({ organization: z.string(), id4n: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MicrostorageId4nOrganization: t.procedure
    .input(z.object({ organization: z.string(), id4n: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MultipleId4nsProperties: t.procedure
    .input(z.object({ id4ns: z.array(z.string()), organizationId: z.string().exactOptional() }))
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
    .input(z.object({ organizationId: z.string() }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrganizationsOrganizationId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrganizationsOrganizationId: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdAddressesBilling: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .output(OrganizationAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrganizationsOrganizationIdAddressesBilling: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrganizationsOrganizationIdAddressesBilling: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdAddressesDefault: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .output(OrganizationAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrganizationsOrganizationIdAddressesDefault: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdCollections: t.procedure
    .input(
      z.object({
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        organizationId: z.string(),
        type: z
          .enum(['ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION'])
          .exactOptional(),
        label: z.string().exactOptional(),
        labelPrefix: z.string().exactOptional(),
        property: z.array(z.string()).exactOptional(),
      }),
    )
    .output(PaginatedResponseOfGuidCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrganizationsOrganizationIdLogo: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .output(PublicImagePresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrganizationsOrganizationIdLogo: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdMessaging: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .output(QueuePresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1OrganizationsOrganizationIdMessaging: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrganizationsOrganizationIdMessagingEnqueueCustomMessage: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdPartner: t.procedure
    .input(
      z.object({
        organizationId: z.string(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PaginatedResponseOfPartnerOrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrganizationsOrganizationIdPartner: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrganizationsOrganizationIdPartner: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdPrivileges: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdRoles: t.procedure
    .input(
      z.object({
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        organizationId: z.string(),
      }),
    )
    .output(PaginatedResponseOfUserRolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdUsers: t.procedure
    .input(
      z.object({
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        organizationId: z.string(),
      }),
    )
    .output(PaginatedResponseOfUserPresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrganizationsOrganizationIdUsersInvite: t.procedure
    .input(
      z.object({
        organizationId: z.string(),
        invitations: z.array(OrganizationUserInvitationSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdUsersUsernameRoles: t.procedure
    .input(
      z.object({
        organizationId: z.string(),
        username: z.string(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PaginatedResponseOfstringSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrganizationsOrganizationIdUsersUsernameRoles: t.procedure
    .input(
      z.object({
        organizationId: z.string(),
        username: z.string(),
        roles: z.array(z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrganizationsOrganizationIdUsersUsernameRoles: t.procedure
    .input(
      z.object({
        organizationId: z.string(),
        username: z.string(),
        roles: z.array(z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicDocumentsId4n: t.procedure
    .input(
      z.object({
        organizationId: z.string().exactOptional(),
        id4n: z.string(),
        owner: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PaginatedResponseOfDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicDocumentsId4nOrganizationIdFileName: t.procedure
    .input(z.object({ organizationId: z.string(), id4n: z.string(), fileName: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicDocumentsId4nOrganizationIdFileNameMetadata: t.procedure
    .input(z.object({ organizationId: z.string(), id4n: z.string(), fileName: z.string() }))
    .output(DocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicHistoryId4n: t.procedure
    .input(
      z.object({
        id4n: z.string(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PaginatedResponseOfHistoryItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicImageImageID: t.procedure
    .input(z.object({ imageID: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicOrganizationsOrganizationId: t.procedure
    .input(z.object({ organizationId: z.string() }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicRoutesId4n: t.procedure
    .input(
      z.object({
        id4n: z.string(),
        type: z.string().default('web'),
        interpolate: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.array(RouteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Roles: t.procedure
    .input(
      z.object({
        privilege: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PaginatedResponseOfRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoutingfilesId4n: t.procedure
    .input(z.object({ id4n: z.string(), organizationId: z.string().exactOptional() }))
    .output(RoutingFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RoutingfilesId4n: t.procedure
    .input(
      z.object({
        id4n: z.string(),
        organizationId: z.string().exactOptional(),
        routing: RoutingFileSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoutingfilesId4nRouteType: t.procedure
    .input(
      z.object({
        id4n: z.string(),
        type: z.string(),
        privateRoutes: z.boolean().default(true).exactOptional(),
        publicRoutes: z.boolean().default(true).exactOptional(),
        interpolate: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(RouteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoutingfilesId4nRoutesType: t.procedure
    .input(
      z.object({
        id4n: z.string(),
        type: z.string(),
        organizationId: z.string().exactOptional(),
        interpolate: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.array(RouteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchGuids: t.procedure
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
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PaginatedResponseOfGuidSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchGuidsAliasesTypes: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TransfersId4nReceiveInfo: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TransfersId4nSendInfo: t.procedure
    .input(z.object({ id4n: z.string() }))
    .output(TransferSendInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TransfersId4nSendInfo: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UserOrganizations: t.procedure
    .input(
      z.object({
        role: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PaginatedResponseOfOrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Users: t.procedure
    .input(
      z.object({
        usernamePrefix: z.string().exactOptional(),
        offset: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
      }),
    )
    .output(PaginatedResponseOfUserPresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersUsername: t.procedure
    .input(z.object({ username: z.string() }))
    .output(UserPresentationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
