import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        contact_id: z.string(),
        page: z
          .int()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .max(60)
          .default(50)
          .meta({ examples: [50] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ examples: ['desc'] })
          .exactOptional(),
      }),
    )
    .output(ContactAttachedCompaniesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdCompanies: t.procedure
    .input(
      z.object({
        contact_id: z.string(),
        id: z
          .string()
          .meta({
            description: 'The unique identifier for the company which is given by Intercom',
            examples: ['58a430d35458202d41b1e65b'],
          }),
      }),
    )
    .output(CompanySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsContactIdCompaniesCompanyId: t.procedure
    .input(z.object({ contact_id: z.string(), company_id: z.string() }))
    .output(CompanySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIdNotes: t.procedure
    .input(
      z.object({
        contact_id: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        order: z.enum(['asc', 'desc']).exactOptional(),
      }),
    )
    .output(NoteListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdNotes: t.procedure
    .input(
      z.object({
        contact_id: z.string(),
        body: z.string().meta({ description: 'The text of the note.', examples: ['New note'] }),
        admin_id: z
          .string()
          .meta({ description: 'The unique identifier of a given admin.', examples: ['123'] })
          .exactOptional(),
      }),
    )
    .output(NoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIdSegments: t.procedure
    .input(z.object({ contact_id: z.string() }))
    .output(ContactSegmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIdSubscriptions: t.procedure
    .input(z.object({ contact_id: z.string() }))
    .output(SubscriptionTypeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdSubscriptions: t.procedure
    .input(
      z.object({
        contact_id: z.string(),
        id: z
          .string()
          .meta({
            description: 'The unique identifier for the subscription which is given by Intercom',
            examples: ['37846'],
          }),
        consent_type: z
          .string()
          .meta({
            description:
              "Ignored. Whether the contact is opted in or out is decided by the subscription type's own `consent_type`, not by this value.",
            examples: ['opt_in'],
          })
          .exactOptional(),
      }),
    )
    .output(SubscriptionTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsContactIdSubscriptionsSubscriptionId: t.procedure
    .input(z.object({ contact_id: z.string(), subscription_id: z.string() }))
    .output(SubscriptionTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactIdTags: t.procedure
    .input(z.object({ contact_id: z.string() }))
    .output(TagListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdTags: t.procedure
    .input(
      z.object({
        contact_id: z.string(),
        id: z
          .string()
          .meta({
            description: 'The unique identifier for the tag which is given by Intercom',
            examples: ['7522907'],
          }),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsContactIdTagsTagId: t.procedure
    .input(z.object({ contact_id: z.string(), tag_id: z.string() }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsDeleted: t.procedure
    .input(
      z.object({
        per_page: z.int().min(1).max(150).default(10).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        escape_identity: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(DeletedContactListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsContactId: t.procedure
    .input(
      z.object({
        contact_id: z.string(),
        include_merge_history: z.boolean().default(false).exactOptional(),
        escape_identity: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(ContactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactsContactId: t.procedure
    .input(
      z.object({
        contact_id: z.string(),
        include_merge_history: z.boolean().default(false).exactOptional(),
        body: z.xor([UpdateContactRequestSchema]),
      }),
    )
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsContactId: t.procedure
    .input(z.object({ contact_id: z.string() }))
    .output(ContactDeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsMerge: t.procedure
    .input(
      z.object({
        include_merge_history: z.boolean().default(false).exactOptional(),
        from: z
          .string()
          .meta({
            description:
              'The unique identifier for the contact to merge away from. Must be a lead.',
            examples: ['5d70dd30de4efd54f42fd526'],
          }),
        into: z
          .string()
          .meta({
            description: 'The unique identifier for the contact to merge into. Must be a user.',
            examples: ['5ba682d23d7cf92bef87bfd4'],
          }),
        skip_duplicate_validation: z
          .boolean()
          .meta({
            description:
              'Set to `true` to merge two contacts that are not duplicates (they share no matching email or phone).',
            examples: [true],
          })
          .exactOptional(),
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
      z.object({
        include_merge_history: z.boolean().default(false).exactOptional(),
        escape_identity: z.boolean().default(true).exactOptional(),
        query: z.xor([SingleFilterSearchRequestSchema, MultipleFilterSearchRequestSchema]),
        pagination: StartingAfterPagingSchema.exactOptional(),
        sort: z
          .object({
            field: z
              .string()
              .meta({ description: 'The field to sort the results on.', examples: ['created_at'] })
              .exactOptional(),
            order: z
              .enum(['ascending', 'descending'])
              .default('descending')
              .meta({
                description:
                  'The order to sort the results in. Defaults to `descending` when omitted. Values other than `ascending` or `descending` return a `400` error with code `invalid_sort_order`.',
                examples: ['descending'],
              })
              .exactOptional(),
          })
          .meta({ description: 'An optional object to sort the results by.' })
          .exactOptional(),
      }),
    )
    .output(ContactListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsActivities: t.procedure
    .input(
      z.object({
        per_page: z.int().min(1).max(150).default(50).exactOptional(),
        starting_after: z.string().exactOptional(),
      }),
    )
    .output(ContactActivityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContacts: t.procedure
    .input(
      z.object({
        include_merge_history: z.boolean().default(false).exactOptional(),
        escape_identity: z.boolean().default(true).exactOptional(),
        per_page: z.int().min(1).max(150).default(10).exactOptional(),
        starting_after: z.string().exactOptional(),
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
      z.object({
        external_id: z.string(),
        include_merge_history: z.boolean().default(false).exactOptional(),
        escape_identity: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(ContactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdArchive: t.procedure
    .input(z.object({ contact_id: z.string() }))
    .output(ContactArchivedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdUnarchive: t.procedure
    .input(z.object({ contact_id: z.string() }))
    .output(ContactUnarchivedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsIdBanners: t.procedure
    .input(z.object({ id: z.string() }))
    .output(BannerListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsIdBannersViewIdDismiss: t.procedure
    .input(z.object({ id: z.string(), view_id: z.string() }))
    .output(BannerDismissSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsContactIdBlock: t.procedure
    .input(z.object({ contact_id: z.string() }))
    .output(ContactBlockedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsIdMergeHistories: t.procedure
    .input(
      z.object({
        id: z.string(),
        cursor: z.string().exactOptional(),
        per_page: z.int().min(1).max(150).default(50).exactOptional(),
        order: z.enum(['asc', 'desc']).exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(ContactsBulkJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
