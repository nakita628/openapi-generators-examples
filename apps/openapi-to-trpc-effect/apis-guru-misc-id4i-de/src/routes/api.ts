import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseOfApiKeyPresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Apikeys: t.procedure
    .input(Schema.toStandardSchemaV1(ApiKeyCreationRequestSchema))
    .output(Schema.toStandardSchemaV1(ApiKeyPresentationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApikeysPrivileges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4nConcerning: Schema.optionalKey(Schema.Boolean),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseOfApiKeyPrivilegeInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApikeysKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApiKeyPresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApikeysKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          active: Schema.optionalKey(Schema.Boolean),
          newLabel: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApikeysKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApikeysKeyPrivileges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseOfApiKeyPrivilegeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApikeysKeyPrivileges: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, privilege: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApikeysKeyPrivileges: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, privilege: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ApikeysKeyPrivilegesPrivilegeId4ns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          privilege: Schema.String,
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseOfId4nPresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApikeysKeyPrivilegesPrivilegeId4ns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          privilege: Schema.String,
          id4ns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of id4ns.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApikeysKeyPrivilegesPrivilegeId4ns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          privilege: Schema.String,
          id4ns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of id4ns.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          fromDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ServiceCostsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillingOrganizationIdPositions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          fromDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BillingPositionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChangelogOrganizationOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          messageMimeType: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('text/mustache')),
          ),
          fromDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseOfChangeLogEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Collections: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCollectionRequestSchema))
    .output(Schema.toStandardSchemaV1(Id4nSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CollectionsId4n: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })))
    .output(Schema.toStandardSchemaV1(GuidCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CollectionsId4n: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1CollectionsId4n: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          createdTimestamp: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The UTC unix timestamp of when this collection has been created',
                readOnly: true,
              }),
          ),
          holderOrganizationId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Organization namespace of the holder of the collection',
            }),
          ),
          label: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 5, {
                expected: 'a string of at least 5 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          ownerOrganizationId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Organization namespace of the collection owner',
              readOnly: true,
            }),
          ),
          physicalState: Schema.optionalKey(
            Schema.Literals(['UNATTACHED', 'ATTACHED', 'DETACHED']).annotate({
              description: 'Physical attachment state of the collection',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'ROUTING_COLLECTION',
              'LOGISTIC_COLLECTION',
              'LABELLED_COLLECTION',
            ]).annotate({ readOnly: true }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CollectionsId4nElements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          organizationId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseOfGuidSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1CollectionsId4nElements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          id4ns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of id4ns.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CollectionsId4nElements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          id4ns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of id4ns.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Countries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseOfCountrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsId4n: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          owner: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseOfDocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsId4nOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          id4n: Schema.String,
          owner: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseOfDocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DocumentsId4nOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, id4n: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DocumentsId4nOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, id4n: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsId4nOrganizationIdFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          id4n: Schema.String,
          fileName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DocumentsId4nOrganizationIdFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          id4n: Schema.String,
          fileName: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DocumentsId4nOrganizationIdFileNameMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          id4n: Schema.String,
          fileName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1DocumentsId4nOrganizationIdFileNameMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          id4n: Schema.String,
          fileName: Schema.String,
          filename: Schema.optionalKey(
            Schema.String.annotate({
              description: 'File Name',
              jsonSchemaExamples: ['publicInfo.pdf'],
            }),
          ),
          mimeType: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Mime Type',
              jsonSchemaExamples: ['text/plain'],
            }),
          ),
          visibility: Schema.optionalKey(VisibilityUpdateSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Guids: t.procedure
    .input(Schema.toStandardSchemaV1(CreateGuidRequestSchema))
    .output(Schema.toStandardSchemaV1(ListOfId4nsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GuidsWithoutCollection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseOfGuidSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GuidsId4n: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id4n: Schema.String, organizationId: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GuidSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1GuidsId4n: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          createdTimestamp: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The UTC unix timestamp of when this GUID has been created',
                jsonSchemaExamples: [1517232722],
                readOnly: true,
              }),
          ),
          holderOrganizationId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Organization namespace of the GUID holder',
              readOnly: true,
            }),
          ),
          ownerOrganizationId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Organization namespace of the GUID owner',
              readOnly: true,
            }),
          ),
          physicalState: Schema.optionalKey(
            Schema.Literals(['UNATTACHED', 'ATTACHED', 'DETACHED']).annotate({
              description: 'Physical attachment state of the GUID',
            }),
          ),
          properties: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'The properties of the organization',
              jsonSchemaExamples: ['de.example'],
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistoryId4n: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          includePrivate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          organization: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('CREATED'),
              Schema.Literal('DESTROYED'),
              Schema.Literal('RECYCLED'),
              Schema.Literal('SHIPMENT_PREPARED'),
              Schema.Literal('STORED'),
              Schema.Literal('RETRIEVED_FROM_STORAGE'),
              Schema.Literal('PACKAGED'),
              Schema.Literal('DISPATCHED'),
              Schema.Literal('RECEIVED'),
              Schema.Literal('DELIVERY_REFUSED'),
              Schema.Literal('REPROCESSING_STARTED'),
              Schema.Literal('REPROCESSING_STEP_STARTED'),
              Schema.Literal('REPROCESSING_STEP_CANCELLED'),
              Schema.Literal('REPROCESSING_STEP_FINISHED'),
              Schema.Literal('REPROCESSING_CANCELLED'),
              Schema.Literal('REPROCESSING_FINISHED'),
              Schema.Literal('DISASSEMBLED'),
              Schema.Literal('MAINTENANCE_STARTED'),
              Schema.Literal('MAINTENANCE_STEP_STARTED'),
              Schema.Literal('MAINTENANCE_STEP_CANCELLED'),
              Schema.Literal('MAINTENANCE_STEP_FINISHED'),
              Schema.Literal('MAINTENANCE_CANCELLED'),
              Schema.Literal('MAINTENANCE_FINISHED'),
              Schema.Literal('PRODUCTION_STARTED'),
              Schema.Literal('PRODUCTION_CANCELLED'),
              Schema.Literal('PRODUCTION_FINISHED'),
              Schema.Literal('PRODUCTION_STEP_STARTED'),
              Schema.Literal('PRODUCTION_STEP_CANCELLED'),
              Schema.Literal('PRODUCTION_STEP_FINISHED'),
              Schema.Literal('QUALITY_CHECK_PERFORMED'),
            ]),
          ),
          qualifier: Schema.optionalKey(Schema.Array(Schema.String)),
          fromDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          toDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseOfHistoryItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1HistoryId4n: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          additionalProperties: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'History items custom additional properties',
            }),
          ),
          organizationId: Schema.String.annotate({
            description: 'Originator of the history item',
            jsonSchemaExamples: ['org.acme'],
          }),
          ownerOrganizationId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Owner of the history item',
              jsonSchemaExamples: ['de.bluerain'],
              readOnly: true,
            }),
          ),
          sequenceId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Forms the primary key of the history item together with the GUID and the organizationId',
              jsonSchemaExamples: [9784],
              readOnly: true,
            }),
          ),
          timestamp: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'History item timestamp',
                jsonSchemaExamples: [1517232722],
                readOnly: true,
              }),
          ),
          type: Schema.Literals([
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
          ]).annotate({
            description: 'Type of the history item',
            jsonSchemaExamples: ['DISPATCHED'],
          }),
          visibility: Schema.optionalKey(VisibilitySchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistoryId4nOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          organizationId: Schema.String,
          includePrivate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseOfHistoryItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistoryId4nOrganizationIdSequenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          organizationId: Schema.String,
          sequenceId: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistoryItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1HistoryId4nOrganizationIdSequenceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          organizationId: Schema.String,
          sequenceId: Schema.Number.check(Schema.isInt32()),
          visibility: Schema.optionalKey(VisibilitySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistoryItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1HistoryId4nOrganizationIdSequenceIdVisibility: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          organizationId: Schema.String,
          sequenceId: Schema.Number.check(Schema.isInt32()),
          public: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Document is publicly readable (if ID4N is owned by the same organization)',
              jsonSchemaExamples: [true],
            }),
          ),
          sharedOrganizationIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Document is readable by these organizations (independend of ID4N ownership)',
              jsonSchemaExamples: [['de.acme', 'com.porsche', 'de.bluerain']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistoryItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Id4nsId4n: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id4n: Schema.String, organizationId: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Id4nPresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Id4nsId4nAlias: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Id4nsId4nAliasAliasType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          aliasType: Schema.Literals([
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
          alias: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'An alias', jsonSchemaExamples: ['alias'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Id4nsId4nAliasAliasType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          aliasType: Schema.Literals([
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Id4nsId4nCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          organizationId: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseOfGuidCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Id4nsId4nProperties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id4n: Schema.String, organizationId: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Id4nsId4nProperties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          organizationId: Schema.String,
          body: Schema.Array(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1Id4nsId4nProperties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          organizationId: Schema.String,
          body: Schema.Record(Schema.String, Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ImportGs1: t.procedure
    .input(Schema.toStandardSchemaV1(ImportGS1CodesRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Info: t.procedure
    .output(Schema.toStandardSchemaV1(AppInfoPresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MicrostorageId4nOrganization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization: Schema.String, id4n: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MicrostorageId4nOrganization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization: Schema.String, id4n: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MultipleId4nsProperties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4ns: Schema.Array(Schema.String),
          organizationId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListOfId4nPropertiesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Organizations: t.procedure
    .input(Schema.toStandardSchemaV1(OrganizationSchema))
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrganizationsOrganizationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 254, {
                expected: 'a string of at most 254 characters',
              }),
            ).annotate({
              description: 'The name of the organization',
              jsonSchemaExamples: ['ACME Inc.'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrganizationsOrganizationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdAddressesBilling: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganizationAddressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrganizationsOrganizationIdAddressesBilling: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          city: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 99, {
              expected: 'a string of at most 99 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['MyCity'] }),
          companyName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 254, {
                expected: 'a string of at most 254 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['ACME Inc.'] }),
          ),
          countryCode: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2, {
              expected: 'a string of at most 2 characters',
            }),
          ).annotate({
            description: 'The ISO 3166 two-letter country code',
            jsonSchemaExamples: ['DE'],
          }),
          countryName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The country name',
              jsonSchemaExamples: ['Germany'],
              readOnly: true,
            }),
          ),
          firstname: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['Max'] }),
          lastname: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['Muster'] }),
          postCode: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 40, {
              expected: 'a string of at most 40 characters',
            }),
          ).annotate({ jsonSchemaExamples: [12345] }),
          street: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 254, {
              expected: 'a string of at most 254 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['Examplestreet 1'] }),
          telephone: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 99, {
                expected: 'a string of at most 99 characters',
              }),
            ).annotate({
              description: 'The telephone number e.g.',
              jsonSchemaExamples: ['+49 8088 12345'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrganizationsOrganizationIdAddressesBilling: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdAddressesDefault: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganizationAddressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrganizationsOrganizationIdAddressesDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          city: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 99, {
              expected: 'a string of at most 99 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['MyCity'] }),
          companyName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 254, {
                expected: 'a string of at most 254 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['ACME Inc.'] }),
          ),
          countryCode: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2, {
              expected: 'a string of at most 2 characters',
            }),
          ).annotate({
            description: 'The ISO 3166 two-letter country code',
            jsonSchemaExamples: ['DE'],
          }),
          countryName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The country name',
              jsonSchemaExamples: ['Germany'],
              readOnly: true,
            }),
          ),
          firstname: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['Max'] }),
          lastname: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['Muster'] }),
          postCode: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 40, {
              expected: 'a string of at most 40 characters',
            }),
          ).annotate({ jsonSchemaExamples: [12345] }),
          street: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 254, {
              expected: 'a string of at most 254 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['Examplestreet 1'] }),
          telephone: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 99, {
                expected: 'a string of at most 99 characters',
              }),
            ).annotate({
              description: 'The telephone number e.g.',
              jsonSchemaExamples: ['+49 8088 12345'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          organizationId: Schema.String,
          type: Schema.optionalKey(
            Schema.Literals(['ROUTING_COLLECTION', 'LOGISTIC_COLLECTION', 'LABELLED_COLLECTION']),
          ),
          label: Schema.optionalKey(Schema.String),
          labelPrefix: Schema.optionalKey(Schema.String),
          property: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseOfGuidCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrganizationsOrganizationIdLogo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(PublicImagePresentationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrganizationsOrganizationIdLogo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdMessaging: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(QueuePresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1OrganizationsOrganizationIdMessaging: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If this value is set to false the queue will be deleted.',
              jsonSchemaExamples: [true],
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['<default>'] })),
          purgeQueue: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Set this value to true if you want to purge the queue.',
              jsonSchemaExamples: [false],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrganizationsOrganizationIdMessagingEnqueueCustomMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          data: Schema.Record(Schema.String, Schema.String).annotate({
            description: 'Custom data in a map. You may use JSON content',
            jsonSchemaExamples: ['x = y'],
          }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description: 'The name of the message (organisation specific)',
            jsonSchemaExamples: ['<event name>'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdPartner: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseOfPartnerOrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1OrganizationsOrganizationIdPartner: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrganizationsOrganizationIdPartner: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdPrivileges: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          organizationId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseOfUserRolesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          organizationId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseOfUserPresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrganizationsOrganizationIdUsersInvite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          invitations: Schema.Array(OrganizationUserInvitationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1OrganizationsOrganizationIdUsersUsernameRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          username: Schema.String,
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseOfstringSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1OrganizationsOrganizationIdUsersUsernameRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          username: Schema.String,
          roles: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1OrganizationsOrganizationIdUsersUsernameRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          username: Schema.String,
          roles: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicDocumentsId4n: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.optionalKey(Schema.String),
          id4n: Schema.String,
          owner: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseOfDocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicDocumentsId4nOrganizationIdFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          id4n: Schema.String,
          fileName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicDocumentsId4nOrganizationIdFileNameMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          id4n: Schema.String,
          fileName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicHistoryId4n: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseOfHistoryItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicImageImageID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ imageID: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicOrganizationsOrganizationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicRoutesId4n: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('web'))),
          interpolate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RouteSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Roles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          privilege: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseOfRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoutingfilesId4n: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id4n: Schema.String, organizationId: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoutingFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RoutingfilesId4n: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          organizationId: Schema.optionalKey(Schema.String),
          routing: RoutingFileSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoutingfilesId4nRouteType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          type: Schema.String,
          privateRoutes: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          publicRoutes: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          interpolate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RouteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RoutingfilesId4nRoutesType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          type: Schema.String,
          organizationId: Schema.optionalKey(Schema.String),
          interpolate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RouteSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchGuids: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alias: Schema.String,
          aliasType: Schema.Literals([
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
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseOfGuidSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchGuidsAliasesTypes: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Literals([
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TransfersId4nReceiveInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          organizationId: Schema.String.annotate({
            description:
              'Organization to take the ownership of the ID. If the sender chose to keep the ownership, this organization becomes the holder. Otherwise, it becomes the new owner.',
            jsonSchemaExamples: ['de.id4i'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TransfersId4nSendInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id4n: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransferSendInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TransfersId4nSendInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id4n: Schema.String,
          holderOrganizationId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The current holder of the object',
              jsonSchemaExamples: ['de.id4i'],
              readOnly: true,
            }),
          ),
          keepOwnership: Schema.Boolean.annotate({
            description: 'Keep the public ownership while transferring the object',
            jsonSchemaExamples: [true],
          }),
          openForClaims: Schema.Boolean.annotate({
            description:
              'Allow anyone who knows (or can scan) the ID4N to claim ownership of this object',
            jsonSchemaExamples: [false],
          }),
          ownerOrganizationId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The current publicly visible owner of the object',
              jsonSchemaExamples: ['de.bluerain'],
              readOnly: true,
            }),
          ),
          recipientOrganizationIds: Schema.Array(Schema.String).annotate({
            description: 'Allow only these organizations to obtain this object',
            jsonSchemaExamples: [['de.acme', 'com.porsche', 'de.bluerain']],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UserOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseOfOrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Users: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usernamePrefix: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedResponseOfUserPresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersUsername: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserPresentationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
