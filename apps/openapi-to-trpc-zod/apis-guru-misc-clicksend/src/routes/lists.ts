import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const listsRouter = t.router({
  getLists: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLists: t.procedure
    .input(
      z
        .object({ list_name: z.string().meta({ description: 'Your contact list name.' }) })
        .meta({ examples: [{ list_name: 'ListCT3QrVL4od' }] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsFromListIdContactsContactIdToListId: t.procedure
    .input(z.object({ from_list_id: z.number(), contact_id: z.number(), to_list_id: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListId: t.procedure.input(z.object({ list_id: z.number() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putListsListId: t.procedure
    .input(
      z.object({
        list_id: z.number(),
        list_name: z.string().meta({ description: 'Your new contact list name.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteListsListId: t.procedure.input(z.object({ list_id: z.number() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getListsListIdContacts: t.procedure.input(z.object({ list_id: z.number() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postListsListIdContacts: t.procedure
    .input(
      z.object({
        list_id: z.number(),
        address_city: z.string().meta({ description: 'Contact city.' }).exactOptional(),
        address_country: z
          .string()
          .meta({ description: 'Contact two-letter country code defined in ISO 3166.' })
          .exactOptional(),
        address_line_1: z.string().meta({ description: 'Contact address line 1.' }).exactOptional(),
        address_line_2: z.string().meta({ description: 'Contact address line 2.' }).exactOptional(),
        address_postal_code: z
          .string()
          .meta({ description: 'Contact postal code.' })
          .exactOptional(),
        address_state: z.string().meta({ description: 'Contact state.' }).exactOptional(),
        custom_1: z.string().meta({ description: 'Contact custom 1 text.' }).exactOptional(),
        custom_2: z.string().meta({ description: 'Contact custom 2 text.' }).exactOptional(),
        custom_3: z.string().meta({ description: 'Contact custom 3 text.' }).exactOptional(),
        custom_4: z.string().meta({ description: 'Contact custom 4 text.' }).exactOptional(),
        email: z.string().meta({ description: 'Contact email.' }).exactOptional(),
        fax_number: z.string().meta({ description: 'Contact fax number.' }).exactOptional(),
        first_name: z.string().meta({ description: 'Contact firstname.' }).exactOptional(),
        last_name: z.string().meta({ description: 'Contact lastname.' }).exactOptional(),
        organization_name: z
          .string()
          .meta({ description: 'Your organization name.' })
          .exactOptional(),
        phone_number: z.string().meta({ description: 'Contact phone number in E.164 format.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListIdContactsContactId: t.procedure
    .input(z.object({ list_id: z.number(), contact_id: z.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsListIdContactsContactId: t.procedure
    .input(
      z.object({
        list_id: z.number(),
        contact_id: z.number(),
        address_city: z.string().meta({ description: 'Contact city.' }).exactOptional(),
        address_country: z
          .string()
          .meta({ description: 'Contact two-letter country code defined in ISO 3166.' })
          .exactOptional(),
        address_line_1: z.string().meta({ description: 'Contact address line 1.' }).exactOptional(),
        address_line_2: z.string().meta({ description: 'Contact address line 2.' }).exactOptional(),
        address_postal_code: z
          .string()
          .meta({ description: 'Contact postal code.' })
          .exactOptional(),
        address_state: z.string().meta({ description: 'Contact state.' }).exactOptional(),
        custom_1: z.string().meta({ description: 'Contact custom 1 text.' }).exactOptional(),
        custom_2: z.string().meta({ description: 'Contact custom 2 text.' }).exactOptional(),
        custom_3: z.string().meta({ description: 'Contact custom 3 text.' }).exactOptional(),
        custom_4: z.string().meta({ description: 'Contact custom 4 text.' }).exactOptional(),
        email: z.string().meta({ description: 'Contact email.' }).exactOptional(),
        fax_number: z.string().meta({ description: 'Contact fax number.' }).exactOptional(),
        first_name: z.string().meta({ description: 'Contact firstname.' }).exactOptional(),
        last_name: z.string().meta({ description: 'Contact lastname.' }).exactOptional(),
        organization_name: z
          .string()
          .meta({ description: 'Contact organization name.' })
          .exactOptional(),
        phone_number: z
          .string()
          .meta({ description: 'Contact phone number in E.164 format.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteListsListIdContactsContactId: t.procedure
    .input(z.object({ list_id: z.number(), contact_id: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListIdExportFilenameFilename: t.procedure
    .input(z.object({ filename: z.string(), list_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListsListIdImport: t.procedure
    .input(
      z.object({
        list_id: z.number(),
        field_order: z
          .array(z.any())
          .meta({ description: 'Your field order for your contact import file.' }),
        file_url: z.string().meta({ description: 'Path to your CSV import file.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListsListIdImportCsvPreview: t.procedure
    .input(
      z.object({
        list_id: z.number(),
        file_url: z.string().meta({ description: 'Path to your CSV import file.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsListIdImportFields: t.procedure.input(z.object({ list_id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putListsListIdRemoveDuplicates: t.procedure
    .input(
      z.object({
        list_id: z.number(),
        fields: z
          .array(z.any())
          .meta({ description: "List of Contact's fields to be used for checking." }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putListsListIdRemoveOptedOutContactsOptOutListId: t.procedure
    .input(z.object({ list_id: z.number(), opt_out_list_id: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
