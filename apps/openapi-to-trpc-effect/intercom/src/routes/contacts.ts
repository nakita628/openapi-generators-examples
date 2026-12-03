import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BannerDismissSchema,
  BannerListSchema,
  BulkCreateContactsRequestSchema,
  BulkDeleteContactsRequestSchema,
  BulkUpdateContactsRequestSchema,
  CompanySchema,
  ContactActivityListSchema,
  ContactArchivedSchema,
  ContactAttachedCompaniesSchema,
  ContactBlockedSchema,
  ContactDeletedSchema,
  ContactListSchema,
  ContactSchema,
  ContactSegmentsSchema,
  ContactUnarchivedSchema,
  ContactsBulkJobSchema,
  CreateContactRequestSchema,
  DeletedContactListSchema,
  MergeHistoryListSchema,
  MergePreviewRequestSchema,
  MergePreviewResponseSchema,
  MultipleFilterSearchRequestSchema,
  NoteListSchema,
  NoteSchema,
  SingleFilterSearchRequestSchema,
  StartingAfterPagingSchema,
  SubscriptionTypeListSchema,
  SubscriptionTypeSchema,
  TagListSchema,
  TagSchema,
  UpdateContactRequestSchema,
} from '../components'

const t = initTRPC.create()

export const contactsRouter = t.router({
  getContactsContactIdCompanies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contact_id: Schema.String,
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(60))
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({ jsonSchemaExamples: [50] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('desc')))
            .annotate({ jsonSchemaExamples: ['desc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactAttachedCompaniesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdCompanies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contact_id: Schema.String,
          id: Schema.String.annotate({
            description: 'The unique identifier for the company which is given by Intercom',
            jsonSchemaExamples: ['58a430d35458202d41b1e65b'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompanySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsContactIdCompaniesCompanyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ contact_id: Schema.String, company_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompanySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIdNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contact_id: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NoteListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contact_id: Schema.String,
          body: Schema.String.annotate({
            description: 'The text of the note.',
            jsonSchemaExamples: ['New note'],
          }),
          admin_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier of a given admin.',
              jsonSchemaExamples: ['123'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NoteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIdSegments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContactSegmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIdSubscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SubscriptionTypeListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contact_id: Schema.String,
          id: Schema.String.annotate({
            description: 'The unique identifier for the subscription which is given by Intercom',
            jsonSchemaExamples: ['37846'],
          }),
          consent_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Ignored. Whether the contact is opted in or out is decided by the subscription type's own `consent_type`, not by this value.",
              jsonSchemaExamples: ['opt_in'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsContactIdSubscriptionsSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ contact_id: Schema.String, subscription_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIdTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TagListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contact_id: Schema.String,
          id: Schema.String.annotate({
            description: 'The unique identifier for the tag which is given by Intercom',
            jsonSchemaExamples: ['7522907'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsContactIdTagsTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ contact_id: Schema.String, tag_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsDeleted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(150),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          escape_identity: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletedContactListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contact_id: Schema.String,
          include_merge_history: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          escape_identity: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactsContactId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contact_id: Schema.String,
          include_merge_history: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          body: Schema.Union([UpdateContactRequestSchema]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsContactId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContactDeletedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsMerge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_merge_history: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          from: Schema.String.annotate({
            description:
              'The unique identifier for the contact to merge away from. Must be a lead.',
            jsonSchemaExamples: ['5d70dd30de4efd54f42fd526'],
          }),
          into: Schema.String.annotate({
            description: 'The unique identifier for the contact to merge into. Must be a user.',
            jsonSchemaExamples: ['5ba682d23d7cf92bef87bfd4'],
          }),
          skip_duplicate_validation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set to `true` to merge two contacts that are not duplicates (they share no matching email or phone).',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsMergePreview: t.procedure
    .input(Schema.toStandardSchemaV1(MergePreviewRequestSchema))
    .output(Schema.toStandardSchemaV1(MergePreviewResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_merge_history: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          escape_identity: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          query: Schema.Union([SingleFilterSearchRequestSchema, MultipleFilterSearchRequestSchema]),
          pagination: Schema.optionalKey(StartingAfterPagingSchema),
          sort: Schema.Struct({
            field: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The field to sort the results on.',
                jsonSchemaExamples: ['created_at'],
              }),
            ),
            order: Schema.Literals(['ascending', 'descending'])
              .pipe(Schema.withDecodingDefault(Effect.succeed('descending')))
              .annotate({
                description:
                  'The order to sort the results in. Defaults to `descending` when omitted. Values other than `ascending` or `descending` return a `400` error with code `invalid_sort_order`.',
                jsonSchemaExamples: ['descending'],
              }),
          }).annotate({ description: 'An optional object to sort the results by.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsActivities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(150),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          starting_after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactActivityListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_merge_history: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          escape_identity: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(150),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          starting_after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContacts: t.procedure
    .input(Schema.toStandardSchemaV1(CreateContactRequestSchema))
    .output(Schema.toStandardSchemaV1(ContactSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsFindByExternalIdExternalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String,
          include_merge_history: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          escape_identity: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdArchive: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContactArchivedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdUnarchive: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContactUnarchivedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsIdBanners: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BannerListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsIdBannersViewIdDismiss: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, view_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BannerDismissSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdBlock: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ contact_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContactBlockedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsIdMergeHistories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(150),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MergeHistoryListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactsBulk: t.procedure
    .input(Schema.toStandardSchemaV1(BulkUpdateContactsRequestSchema))
    .output(Schema.toStandardSchemaV1(ContactsBulkJobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsBulk: t.procedure
    .input(Schema.toStandardSchemaV1(BulkCreateContactsRequestSchema))
    .output(Schema.toStandardSchemaV1(ContactsBulkJobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsBulkDelete: t.procedure
    .input(Schema.toStandardSchemaV1(BulkDeleteContactsRequestSchema))
    .output(Schema.toStandardSchemaV1(ContactsBulkJobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsBulkId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContactsBulkJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
