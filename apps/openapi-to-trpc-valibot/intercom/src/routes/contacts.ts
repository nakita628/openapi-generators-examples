import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        contact_id: v.string(),
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 1), v.metadata({ examples: [1] })),
        per_page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(60)), 50),
          v.metadata({ examples: [50] }),
        ),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'desc'),
          v.metadata({ examples: ['desc'] }),
        ),
      }),
    )
    .output(ContactAttachedCompaniesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdCompanies: t.procedure
    .input(
      v.object({
        contact_id: v.string(),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for the company which is given by Intercom'),
          v.metadata({ examples: ['58a430d35458202d41b1e65b'] }),
        ),
      }),
    )
    .output(CompanySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsContactIdCompaniesCompanyId: t.procedure
    .input(v.object({ contact_id: v.string(), company_id: v.string() }))
    .output(CompanySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIdNotes: t.procedure
    .input(
      v.object({
        contact_id: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        order: v.optional(v.picklist(['asc', 'desc'])),
      }),
    )
    .output(NoteListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdNotes: t.procedure
    .input(
      v.object({
        contact_id: v.string(),
        body: v.pipe(
          v.string(),
          v.description('The text of the note.'),
          v.metadata({ examples: ['New note'] }),
        ),
        admin_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The unique identifier of a given admin.'),
            v.metadata({ examples: ['123'] }),
          ),
        ),
      }),
    )
    .output(NoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIdSegments: t.procedure
    .input(v.object({ contact_id: v.string() }))
    .output(ContactSegmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIdSubscriptions: t.procedure
    .input(v.object({ contact_id: v.string() }))
    .output(SubscriptionTypeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdSubscriptions: t.procedure
    .input(
      v.object({
        contact_id: v.string(),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for the subscription which is given by Intercom'),
          v.metadata({ examples: ['37846'] }),
        ),
        consent_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Ignored. Whether the contact is opted in or out is decided by the subscription type's own `consent_type`, not by this value.",
            ),
            v.metadata({ examples: ['opt_in'] }),
          ),
        ),
      }),
    )
    .output(SubscriptionTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsContactIdSubscriptionsSubscriptionId: t.procedure
    .input(v.object({ contact_id: v.string(), subscription_id: v.string() }))
    .output(SubscriptionTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIdTags: t.procedure
    .input(v.object({ contact_id: v.string() }))
    .output(TagListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdTags: t.procedure
    .input(
      v.object({
        contact_id: v.string(),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for the tag which is given by Intercom'),
          v.metadata({ examples: ['7522907'] }),
        ),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsContactIdTagsTagId: t.procedure
    .input(v.object({ contact_id: v.string(), tag_id: v.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsDeleted: t.procedure
    .input(
      v.object({
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(150)), 10),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        escape_identity: v.optional(v.boolean(), true),
      }),
    )
    .output(DeletedContactListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactId: t.procedure
    .input(
      v.object({
        contact_id: v.string(),
        include_merge_history: v.optional(v.boolean(), false),
        escape_identity: v.optional(v.boolean(), true),
      }),
    )
    .output(ContactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactsContactId: t.procedure
    .input(
      v.object({
        contact_id: v.string(),
        include_merge_history: v.optional(v.boolean(), false),
        body: v.union([UpdateContactRequestSchema]),
      }),
    )
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsContactId: t.procedure
    .input(v.object({ contact_id: v.string() }))
    .output(ContactDeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsMerge: t.procedure
    .input(
      v.object({
        include_merge_history: v.optional(v.boolean(), false),
        from: v.pipe(
          v.string(),
          v.description(
            'The unique identifier for the contact to merge away from. Must be a lead.',
          ),
          v.metadata({ examples: ['5d70dd30de4efd54f42fd526'] }),
        ),
        into: v.pipe(
          v.string(),
          v.description('The unique identifier for the contact to merge into. Must be a user.'),
          v.metadata({ examples: ['5ba682d23d7cf92bef87bfd4'] }),
        ),
        skip_duplicate_validation: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to `true` to merge two contacts that are not duplicates (they share no matching email or phone).',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsMergePreview: t.procedure
    .input(MergePreviewRequestSchema)
    .output(MergePreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsSearch: t.procedure
    .input(
      v.object({
        include_merge_history: v.optional(v.boolean(), false),
        escape_identity: v.optional(v.boolean(), true),
        query: v.union([SingleFilterSearchRequestSchema, MultipleFilterSearchRequestSchema]),
        pagination: v.optional(StartingAfterPagingSchema),
        sort: v.optional(
          v.pipe(
            v.object({
              field: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The field to sort the results on.'),
                  v.metadata({ examples: ['created_at'] }),
                ),
              ),
              order: v.pipe(
                v.optional(v.picklist(['ascending', 'descending']), 'descending'),
                v.description(
                  'The order to sort the results in. Defaults to `descending` when omitted. Values other than `ascending` or `descending` return a `400` error with code `invalid_sort_order`.',
                ),
                v.metadata({ examples: ['descending'] }),
              ),
            }),
            v.description('An optional object to sort the results by.'),
          ),
        ),
      }),
    )
    .output(ContactListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsActivities: t.procedure
    .input(
      v.object({
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(150)), 50),
        starting_after: v.optional(v.string()),
      }),
    )
    .output(ContactActivityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContacts: t.procedure
    .input(
      v.object({
        include_merge_history: v.optional(v.boolean(), false),
        escape_identity: v.optional(v.boolean(), true),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(150)), 10),
        starting_after: v.optional(v.string()),
      }),
    )
    .output(ContactListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContacts: t.procedure
    .input(CreateContactRequestSchema)
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsFindByExternalIdExternalId: t.procedure
    .input(
      v.object({
        external_id: v.string(),
        include_merge_history: v.optional(v.boolean(), false),
        escape_identity: v.optional(v.boolean(), true),
      }),
    )
    .output(ContactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdArchive: t.procedure
    .input(v.object({ contact_id: v.string() }))
    .output(ContactArchivedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdUnarchive: t.procedure
    .input(v.object({ contact_id: v.string() }))
    .output(ContactUnarchivedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsIdBanners: t.procedure
    .input(v.object({ id: v.string() }))
    .output(BannerListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsIdBannersViewIdDismiss: t.procedure
    .input(v.object({ id: v.string(), view_id: v.string() }))
    .output(BannerDismissSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdBlock: t.procedure
    .input(v.object({ contact_id: v.string() }))
    .output(ContactBlockedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsIdMergeHistories: t.procedure
    .input(
      v.object({
        id: v.string(),
        cursor: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(150)), 50),
        order: v.optional(v.picklist(['asc', 'desc'])),
      }),
    )
    .output(MergeHistoryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactsBulk: t.procedure
    .input(BulkUpdateContactsRequestSchema)
    .output(ContactsBulkJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsBulk: t.procedure
    .input(BulkCreateContactsRequestSchema)
    .output(ContactsBulkJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsBulkDelete: t.procedure
    .input(BulkDeleteContactsRequestSchema)
    .output(ContactsBulkJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsBulkId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ContactsBulkJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
