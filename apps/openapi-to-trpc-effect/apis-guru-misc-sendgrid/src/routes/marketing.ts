import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  AllSegmentsResponseSchema,
  AutomationsLinkStatsResponseSchema,
  AutomationsResponseSchema,
  ContactDetails2Schema,
  ContactDetails3Schema,
  ContactExportSchema,
  ContactImportSchema,
  ContactRequestSchema,
  CustomFieldDefinitionsResponseSchema,
  FullSegmentSchema,
  ListSchema,
  MetadataSchema,
  ReservedFieldDefinitionsResponseSchema,
  SegmentResponseSchema,
  SegmentSummarySchema,
  SegmentWriteV2Schema,
  SelfmetadataSchema,
  SenderIDSchema,
  SinglesendRequestSchema,
  SinglesendResponseSchema,
  SinglesendResponseShortSchema,
  SinglesendScheduleSchema,
  SinglesendsLinkStatsResponseSchema,
  SinglesendsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const marketingRouter = t.router({
  getMarketingContacts: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _metadata: Schema.optionalKey(SelfmetadataSchema),
          contact_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          result: Schema.optionalKey(Schema.Array(ContactDetails3Schema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contacts: Schema.Array(ContactRequestSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(30000))
            .annotate({
              description:
                'One or more contacts objects that you intend to upsert. The available fields for a contact, including the required `email` field are described below.',
            }),
          list_ids: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'An array of List ID strings that this contact will be added to.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Indicates that the contacts are queued for processing. Check the job status with the "Import Contacts Status" endpoint.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          delete_all_contacts: Schema.optionalKey(Schema.String),
          ids: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: Schema.Struct({}).annotate({ description: 'The deletion job ID.' }),
        }).annotate({ description: 'The deletion job has been accepted and is being processed.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingContactsBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ids: Schema.Array(Schema.String).check(Schema.isMaxLength(100)) }).annotate(
          { description: 'Array of IDs', jsonSchemaExamples: [{ ids: ['1234', '1235'] }] },
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(Schema.Array(ContactDetails3Schema)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingContactsCount: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billable_breakdown: Schema.optionalKey(
            Schema.Struct({
              breakdown: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    "A map of each subuser's billable contact usage. Each key is the subuser's ID and each value is the usage thus far this month.",
                }),
              ),
              total: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: "The sum of all the subuser's billable contacts",
                }),
              ),
            }).annotate({
              description:
                '`billable_breakdown` will only appear to the parent user in an account with subusers.',
            }),
          ),
          billable_count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ description: 'The count of contacts this month for billing purposes.' }),
          contact_count: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The total number of contacts.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingContactsExports: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _metadata: Schema.optionalKey(
            Schema.Struct({
              next: Schema.optionalKey(
                Schema.String.annotate({ description: 'Link to next page.' }),
              ),
              prev: Schema.optionalKey(Schema.String),
              self: Schema.optionalKey(
                Schema.String.annotate({ description: 'Link to this page.' }),
              ),
            }),
          ),
          result: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                _metadata: Schema.optionalKey(
                  Schema.Struct({
                    next: Schema.optionalKey(Schema.String),
                    prev: Schema.optionalKey(Schema.String),
                    self: Schema.optionalKey(Schema.String),
                  }),
                ),
                completed_at: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'This ISO8601 timestamp when the export was completed.',
                  }),
                ),
                created_at: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'This ISO8601 timestamp when the export was created.',
                  }),
                ),
                expires_at: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'This ISO8601 timestamp when the export expires.',
                  }),
                ),
                export_type: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Allowed types: `contacts_export`, `list_export`, or `segment_export`.',
                  }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Export jobs ID.' })),
                lists: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      ID: Schema.optionalKey(Schema.String),
                      Name: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
                segments: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      ID: Schema.optionalKey(Schema.String),
                      Name: Schema.optionalKey(Schema.String),
                    }),
                  ),
                ),
                status: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Allowed values: `pending`, `ready`, or `failure`.',
                  }),
                ),
                urls: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'One or more download URLs for the contact file(s) if the status is `ready`.',
                  }),
                ),
                user_id: Schema.optionalKey(Schema.String.annotate({ description: 'User ID.' })),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingContactsExports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_type: Schema.Literals(['csv', 'json'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('csv')))
            .annotate({ description: 'File type for export file. Choose from `json` or `csv`.' }),
          list_ids: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description: 'IDs of the contact lists you want to export.',
            }),
          ),
          max_file_size: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(5000)))
            .annotate({
              description:
                'The maximum size of an export file in MB. Note that when this option is specified, multiple output files may be returned from the export.',
            }),
          notifications: Schema.optionalKey(
            Schema.Struct({ email: Schema.optionalKey(Schema.Boolean) }),
          ),
          segment_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'IDs of the contact segments you want to export.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _metadata: MetadataSchema,
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the export job.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingContactsExportsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContactExportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingContactsImports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_mappings: Schema.Array(Schema.Union([Schema.String, Schema.NullOr(Schema.Unknown)]))
            .check(Schema.isMinLength(1))
            .annotate({ description: 'Import file header to reserved/custom field mapping.' }),
          file_type: Schema.Literal('csv').annotate({ description: 'Upload file type.' }),
          list_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'All contacts will be added to each of the specified lists.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the import job.' }),
          ),
          upload_headers: Schema.optionalKey(
            Schema.Array(Schema.Struct({ header: Schema.String, value: Schema.String })).annotate({
              description: 'A list of headers that must be included in PUT request.',
            }),
          ),
          upload_uri: Schema.optionalKey(
            Schema.String.annotate({ description: 'The URI to PUT the upload file to.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingContactsImportsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContactImportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingContactsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ query: Schema.String }).annotate({
          jsonSchemaExamples: [
            {
              query:
                "email LIKE 'ENTER_COMPLETE_OR_PARTIAL_EMAIL_ADDRESS_HERE%' AND CONTAINS(list_ids, 'YOUR_LIST_IDs')",
            },
          ],
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _metadata: Schema.optionalKey(SelfmetadataSchema),
          contact_count: Schema.Number.annotate({
            description: 'The total number of contacts matched.',
          }),
          result: Schema.optionalKey(Schema.Array(ContactDetails3Schema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingContactsSearchEmails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          emails: Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ).annotate({
            description:
              'One or more primary emails and/or alternate emails to search through your contacts for.',
          }),
        }).annotate({
          description: '',
          jsonSchemaExamples: [
            { emails: ['jane_doe@example.com', 'john_doe@example.com', 'joann_doe@example.com'] },
          ],
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.StructWithRest(Schema.Struct({}), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingContactsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContactDetails3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingFieldDefinitions: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            _metadata: Schema.optionalKey(MetadataSchema),
            custom_fields: Schema.Array(CustomFieldDefinitionsResponseSchema),
            reserved_fields: ReservedFieldDefinitionsResponseSchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).length >= 0),
          Schema.makeFilter((input) => Object.keys(input).length <= 120),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingFieldDefinitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_type: Schema.Literals(['Text', 'Number', 'Date']),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ field_type: 'Text', name: 'custom_field_name' }] }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = CustomFieldDefinitionsResponseSchema
          const M1 = Schema.Struct({ _metadata: Schema.optionalKey(MetadataSchema) })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingFieldDefinitionsCustomFieldId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ custom_field_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingFieldDefinitionsCustomFieldId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_field_id: Schema.String,
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = CustomFieldDefinitionsResponseSchema
          const M1 = Schema.Struct({ _metadata: Schema.optionalKey(MetadataSchema) })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _metadata: Schema.optionalKey(MetadataSchema),
          result: Schema.optionalKey(Schema.Array(ListSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'Your name for your list' }),
        }).annotate({ jsonSchemaExamples: [{ name: 'list-name' }] }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingListsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          contact_sample: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = ListSchema
          const M1 = Schema.Struct({ contact_sample: Schema.optionalKey(ContactDetails2Schema) })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingListsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          delete_contacts: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'job_id of the async job' }),
          ),
        }).annotate({ description: 'The delete has been accepted and is processing.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingListsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Your name for your list.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingListsIdContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          contact_ids: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'job_id of the async job' }),
          ),
        }).annotate({ description: 'The removal is accepted and processing.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingListsIdContactsCount: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billable_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          contact_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_list_ids: Schema.optionalKey(Schema.String),
          no_parent_list_id: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(SegmentSummarySchema).check(
            Schema.isMinLength(0),
            Schema.isUnique(),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = SegmentWriteV2Schema
          const M1 = Schema.Struct({
            parent_list_id: Schema.optionalKey(
              Schema.String.check(
                Schema.isUUID(),
                Schema.makeFilter((input) => [...input].length === 36, {
                  expected: 'a string of 36 characters',
                }),
              ).annotate({
                description:
                  'The id of the list if this segment is a child of a list.  This implies the query is rewritten as `(${query_dsl}) AND CONTAINS(list_ids, ${parent_list_id})`',
              }),
            ),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .output(Schema.toStandardSchemaV1(FullSegmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSegments20: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent_list_ids: Schema.optionalKey(Schema.String),
          no_parent_list_id: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AllSegmentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSegments20: t.procedure
    .input(Schema.toStandardSchemaV1(SegmentWriteV2Schema))
    .output(Schema.toStandardSchemaV1(SegmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSegments20SegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          segment_id: Schema.String,
          contacts_sample: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SegmentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingSegments20SegmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ segment_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingSegments20SegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          segment_id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'Name of the segment.' }),
          ),
          query_dsl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'SQL query which will filter contacts based on the conditions provided',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SegmentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSegmentsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
        }).annotate({
          jsonSchemaExamples: [
            {
              ids: [
                'a14dcc63-d651-4c57-9826-4a3705f5c78d',
                'f3de551e-dc5c-4d42-bd08-c7f87f87f0e8',
                '1b8107b5-adf4-401c-8865-fa84ba178fb9',
                'd7900715-c904-4728-acff-9ab79627579e',
                '16641f5b-cfa3-41b9-9626-244488ee85b1',
              ],
            },
          ],
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                error: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'error message that indicates why segment cannot be deleted ("in-use", "segment not found", "invalid uuid")',
                  }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Segment ID' })),
                resources: Schema.optionalKey(
                  Schema.Struct({
                    ids: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({ description: 'the resource ids' }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'the type of resource in use (e.g., "automation")',
                      }),
                    ),
                  }).annotate({ description: 'resources in which segment is being used' }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSegmentsSegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          segment_id: Schema.String.check(
            Schema.isUUID(),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
          query_json: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FullSegmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingSegmentsSegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          segment_id: Schema.String.check(
            Schema.isUUID(),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingSegmentsSegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          segment_id: Schema.String.check(
            Schema.isUUID(),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'Name of the segment.' }),
          parent_list_ids: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isUnique())
              .annotate({
                description:
                  'The array of list ids to filter contacts on when building this segment. It allows only one such list id for now. We will support more in future',
              }),
          ),
          query_dsl: Schema.String.annotate({
            description: 'SQL query which will filter contacts based on the conditions provided',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FullSegmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSenders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String.annotate({
            description: 'The physical address of the sender identity.',
          }),
          address_2: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Additional sender identity address information.',
            }),
          ),
          city: Schema.String.annotate({ description: 'The city of the sender identity.' }),
          country: Schema.String.annotate({ description: 'The country of the sender identity.' }),
          from: Schema.Struct({
            email: Schema.String.annotate({
              description:
                'This is where the email will appear to originate from for your recipient',
            }),
            name: Schema.String.annotate({
              description:
                'This is the name appended to the from email field. IE - Your name or company name.',
            }),
          }),
          nickname: Schema.String.annotate({
            description: 'A nickname for the sender identity. Not used for sending.',
          }),
          reply_to: Schema.optionalKey(
            Schema.Struct({
              email: Schema.String.annotate({
                description: 'This is the email that your recipient will reply to.',
              }),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'This is the name appended to the reply to email field. IE - Your name or company name.',
                }),
              ),
            }),
          ),
          state: Schema.optionalKey(
            Schema.String.annotate({ description: 'The state of the sender identity.' }),
          ),
          zip: Schema.optionalKey(
            Schema.String.annotate({ description: 'The zipcode of the sender identity.' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              address: '1234 Fake St.',
              address_2: '',
              city: 'San Francisco',
              country: 'United States',
              from: { email: 'orders@example.com', name: 'Example Orders' },
              nickname: 'Example Orders',
              reply_to: { email: 'support@example.com', name: 'Example Support' },
              state: 'CA',
              zip: '94105',
            },
          ],
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SenderIDSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSinglesends: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _metadata: Schema.optionalKey(MetadataSchema),
          result: Schema.optionalKey(Schema.Array(SinglesendResponseShortSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSinglesends: t.procedure
    .input(Schema.toStandardSchemaV1(SinglesendRequestSchema))
    .output(Schema.toStandardSchemaV1(SinglesendResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingSinglesends: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSinglesendsCategories: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categories: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(1000), Schema.isUnique())
              .annotate({
                description:
                  'list of latest one thousand unique categories associated with all Single Sends in ascending order',
              }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSinglesendsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_token: Schema.optionalKey(Schema.String),
          categories: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isUnique())
              .annotate({
                description:
                  'categories to associate with this Single Send, match any single send that has at least one of the categories',
              }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description: 'leading and trailing wildcard search on name of the Single Send',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Array(Schema.Literals(['draft', 'scheduled', 'triggered']))
              .check(Schema.isUnique())
              .annotate({ description: 'current status of the Single Send' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _metadata: Schema.optionalKey(MetadataSchema),
          result: Schema.optionalKey(Schema.Array(SinglesendResponseShortSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingSinglesendsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SinglesendResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingSinglesendsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                "The name of the duplicate Single Send. If you choose to leave the name field blank, your duplicate will be assigned the name of the Single Send it was copied from with the text 'Copy of ' prepended to it. The end of the new Single Send name, including 'Copy of ', will be trimmed if the name exceeds the character limit.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SinglesendResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingSinglesendsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMarketingSinglesendsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          categories: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(10), Schema.isUnique())
              .annotate({ description: 'The categories to associate with this Single Send.' }),
          ),
          email_config: Schema.Struct({
            custom_unsubscribe_url: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ).annotate({
                description:
                  'The URL allowing recipients to unsubscribe — you must provide this or the `suppression_group_id`.',
              }),
            ),
            design_id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A `design_id` can be used in place of `html_content`, `plain_content`, and/or `subject`. You can retrieve a design\'s ID from the ["List Designs" endpoint](https://sendgrid.api-docs.io/v3.0/designs-api/list-designs) or by pulling it from the design\'s detail page URL in the Marketing Campaigns App.',
              }),
            ),
            editor: Schema.Literals(['code', 'design'])
              .pipe(Schema.withDecodingDefault(Effect.succeed('code')))
              .annotate({
                description:
                  'The editor — `"design"` or `"code"` — used to modify the Single Send\'s design in the Marketing Campaigns App.',
              }),
            generate_plain_content: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(true)),
            ).annotate({
              description:
                'If set to `true`, `plain_content` is always generated from `html_content`. If set to false, `plain_content` is not altered.',
            }),
            html_content: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The HTML content of the Single Send. Do not include this field when using a `design_id`.',
              }),
            ),
            ip_pool: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The name of the IP Pool from which the Single Send emails are sent.',
              }),
            ),
            plain_content: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The plain text content of the Single Send. Do not include this field when using a `design_id`.',
              }),
            ),
            sender_id: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description:
                  'The ID of the verified Sender. You can retrieve a verified Sender\'s ID from the ["Get Verified Senders" endpoint](https://sendgrid.api-docs.io/v3.0/sender-verification/get-verified-senders) or by pulling it from the Sender\'s detail page URL in the SendGrid App.',
              }),
            ),
            subject: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The subject line of the Single Send. Do not include this field when using a `design_id`.',
              }),
            ),
            suppression_group_id: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description:
                  'The ID of the Suppression Group to allow recipients to unsubscribe — you must provide this or the `custom_unsubscribe_url`.',
              }),
            ),
          }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ description: 'The name of the Single Send.' }),
          send_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The ISO 8601 time at which to send the Single Send — this must be set for a future time.',
            }),
          ),
          send_to: Schema.Struct({
            all: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
              description:
                'Set to `true` to send to All Contacts. If set to `false`, at least one `list_ids` or `segment_ids` value must be provided before the Single Send is scheduled to be sent to recipients.',
            }),
            list_ids: Schema.optionalKey(
              Schema.Array(Schema.String.check(Schema.isUUID()))
                .check(Schema.isMaxLength(10))
                .annotate({
                  description: 'The recipient List IDs that will receive the Single Send.',
                }),
            ),
            segment_ids: Schema.optionalKey(
              Schema.Array(Schema.String.check(Schema.isUUID()))
                .check(Schema.isMaxLength(10))
                .annotate({
                  description: 'The recipient Segment IDs that will receive the Single Send.',
                }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SinglesendResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMarketingSinglesendsIdSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          send_at: Schema.Literal('now').annotate({
            description:
              'This is the ISO 8601 time at which to send the Single Send; must be in future, or the string "now"',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          send_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: '' }),
          ),
          status: Schema.optionalKey(Schema.Literal('scheduled')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingSinglesendsIdSchedule: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SinglesendScheduleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsAutomations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          automation_ids: Schema.optionalKey(
            Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(25)),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutomationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsAutomationsExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
          ),
          timezone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('UTC'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String.annotate({ description: 'CSV data' })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsAutomationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          group_by: Schema.optionalKey(Schema.Array(Schema.Literal('step_id'))),
          step_ids: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
          ),
          aggregated_by: Schema.Literals(['day', 'total']).pipe(
            Schema.withDecodingDefault(Effect.succeed('total')),
          ),
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          timezone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('UTC'))),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutomationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsAutomationsIdLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          group_by: Schema.optionalKey(Schema.Array(Schema.Literal('step_id'))),
          step_ids: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutomationsLinkStatsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsSinglesends: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          singlesend_ids: Schema.optionalKey(
            Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(25)),
          ),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SinglesendsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsSinglesendsExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
          ),
          timezone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('UTC'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String.annotate({ description: 'CSV data' })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsSinglesendsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          aggregated_by: Schema.Literals(['day', 'total']).pipe(
            Schema.withDecodingDefault(Effect.succeed('total')),
          ),
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          timezone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('UTC'))),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          page_token: Schema.optionalKey(Schema.String),
          group_by: Schema.optionalKey(Schema.Array(Schema.Literals(['ab_variation', 'ab_phase']))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SinglesendsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingStatsSinglesendsIdLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          page_token: Schema.optionalKey(Schema.String),
          group_by: Schema.optionalKey(Schema.Array(Schema.Literals(['ab_variation', 'ab_phase']))),
          ab_variation_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          ab_phase_id: Schema.optionalKey(Schema.Literals(['test', 'send'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SinglesendsLinkStatsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingTestSendEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_unsubscribe_url: Schema.optionalKey(
            Schema.String.annotate({ description: 'A custom unsubscribe URL.' }),
          ),
          emails: Schema.Array(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          )
            .check(Schema.isMinLength(1), Schema.isMaxLength(10), Schema.isUnique())
            .annotate({
              description: 'An array of email addresses you want to send the test message to.',
            }),
          from_address: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description: 'You can either specify this address or specify a verified sender ID.',
            }),
          ),
          sender_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'This ID must belong to a verified sender. Alternatively, you may supply a `from_address` email.',
            }),
          ),
          suppression_group_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          template_id: Schema.String.check(Schema.isUUID()).annotate({
            description:
              'The ID of the template that you would like to use. If you use a template that contains a subject and content (either text or HTML), then those values specified at the personalizations or message level will not be used.',
          }),
          version_id_override: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                ' You can override the active template with an alternative template version by passing the version ID in this field. If this field is blank, the active template version will be used.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              custom_unsubscribe_url: 'https://example.com/unsubscribe',
              emails: ['janedoe@example.com', 'tiramisu@example.com', 'bundt@example.com'],
              sender_id: 6060664,
              suppression_group_id: 21865513,
              template_id: 'f8f77db8-b9fa-4b3c-9ee8-de3d582016b8',
              version_id_override: '7734f757-8eb8-4d22-b7f0-779a72f32986',
            },
          ],
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
