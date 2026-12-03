import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const listsRouter = t.router({
  getLists: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLists: t.procedure
    .input(
      v.pipe(
        v.object({ list_name: v.pipe(v.string(), v.description('Your contact list name.')) }),
        v.metadata({ examples: [{ list_name: 'ListCT3QrVL4od' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsFromListIdContactsContactIdToListId: t.procedure
    .input(v.object({ from_list_id: v.number(), contact_id: v.number(), to_list_id: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListId: t.procedure.input(v.object({ list_id: v.number() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putListsListId: t.procedure
    .input(
      v.object({
        list_id: v.number(),
        list_name: v.optional(v.pipe(v.string(), v.description('Your new contact list name.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteListsListId: t.procedure.input(v.object({ list_id: v.number() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getListsListIdContacts: t.procedure.input(v.object({ list_id: v.number() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postListsListIdContacts: t.procedure
    .input(
      v.object({
        list_id: v.number(),
        address_city: v.optional(v.pipe(v.string(), v.description('Contact city.'))),
        address_country: v.optional(
          v.pipe(v.string(), v.description('Contact two-letter country code defined in ISO 3166.')),
        ),
        address_line_1: v.optional(v.pipe(v.string(), v.description('Contact address line 1.'))),
        address_line_2: v.optional(v.pipe(v.string(), v.description('Contact address line 2.'))),
        address_postal_code: v.optional(v.pipe(v.string(), v.description('Contact postal code.'))),
        address_state: v.optional(v.pipe(v.string(), v.description('Contact state.'))),
        custom_1: v.optional(v.pipe(v.string(), v.description('Contact custom 1 text.'))),
        custom_2: v.optional(v.pipe(v.string(), v.description('Contact custom 2 text.'))),
        custom_3: v.optional(v.pipe(v.string(), v.description('Contact custom 3 text.'))),
        custom_4: v.optional(v.pipe(v.string(), v.description('Contact custom 4 text.'))),
        email: v.optional(v.pipe(v.string(), v.description('Contact email.'))),
        fax_number: v.optional(v.pipe(v.string(), v.description('Contact fax number.'))),
        first_name: v.optional(v.pipe(v.string(), v.description('Contact firstname.'))),
        last_name: v.optional(v.pipe(v.string(), v.description('Contact lastname.'))),
        organization_name: v.optional(v.pipe(v.string(), v.description('Your organization name.'))),
        phone_number: v.pipe(v.string(), v.description('Contact phone number in E.164 format.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListIdContactsContactId: t.procedure
    .input(v.object({ list_id: v.number(), contact_id: v.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsListIdContactsContactId: t.procedure
    .input(
      v.object({
        list_id: v.number(),
        contact_id: v.number(),
        address_city: v.optional(v.pipe(v.string(), v.description('Contact city.'))),
        address_country: v.optional(
          v.pipe(v.string(), v.description('Contact two-letter country code defined in ISO 3166.')),
        ),
        address_line_1: v.optional(v.pipe(v.string(), v.description('Contact address line 1.'))),
        address_line_2: v.optional(v.pipe(v.string(), v.description('Contact address line 2.'))),
        address_postal_code: v.optional(v.pipe(v.string(), v.description('Contact postal code.'))),
        address_state: v.optional(v.pipe(v.string(), v.description('Contact state.'))),
        custom_1: v.optional(v.pipe(v.string(), v.description('Contact custom 1 text.'))),
        custom_2: v.optional(v.pipe(v.string(), v.description('Contact custom 2 text.'))),
        custom_3: v.optional(v.pipe(v.string(), v.description('Contact custom 3 text.'))),
        custom_4: v.optional(v.pipe(v.string(), v.description('Contact custom 4 text.'))),
        email: v.optional(v.pipe(v.string(), v.description('Contact email.'))),
        fax_number: v.optional(v.pipe(v.string(), v.description('Contact fax number.'))),
        first_name: v.optional(v.pipe(v.string(), v.description('Contact firstname.'))),
        last_name: v.optional(v.pipe(v.string(), v.description('Contact lastname.'))),
        organization_name: v.optional(
          v.pipe(v.string(), v.description('Contact organization name.')),
        ),
        phone_number: v.optional(
          v.pipe(v.string(), v.description('Contact phone number in E.164 format.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteListsListIdContactsContactId: t.procedure
    .input(v.object({ list_id: v.number(), contact_id: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListIdExportFilenameFilename: t.procedure
    .input(v.object({ filename: v.string(), list_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListsListIdImport: t.procedure
    .input(
      v.object({
        list_id: v.number(),
        field_order: v.pipe(
          v.array(v.any()),
          v.description('Your field order for your contact import file.'),
        ),
        file_url: v.pipe(v.string(), v.description('Path to your CSV import file.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListsListIdImportCsvPreview: t.procedure
    .input(
      v.object({
        list_id: v.number(),
        file_url: v.pipe(v.string(), v.description('Path to your CSV import file.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListIdImportFields: t.procedure.input(v.object({ list_id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putListsListIdRemoveDuplicates: t.procedure
    .input(
      v.object({
        list_id: v.number(),
        fields: v.pipe(
          v.array(v.any()),
          v.description("List of Contact's fields to be used for checking."),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsListIdRemoveOptedOutContactsOptOutListId: t.procedure
    .input(v.object({ list_id: v.number(), opt_out_list_id: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
