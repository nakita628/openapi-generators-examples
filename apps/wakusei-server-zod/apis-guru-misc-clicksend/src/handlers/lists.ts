import { os } from '@orpc/server'
import * as z from 'zod'

export const getLists = os
  .route({
    method: 'GET',
    path: '/lists',
    tags: ['Contact Lists'],
    summary: 'Get all Contact Lists',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLists = os
  .route({
    method: 'POST',
    path: '/lists',
    tags: ['Contact Lists'],
    summary: 'Create a new contact list',
  })
  .input(
    z
      .object({ list_name: z.string().meta({ description: 'Your contact list name.' }) })
      .meta({ examples: [{ list_name: 'ListCT3QrVL4od' }] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putListsFromListIdContactsContactIdToListId = os
  .route({
    method: 'PUT',
    path: '/lists/{from_list_id}/contacts/{contact_id}/{to_list_id}',
    tags: ['Contacts'],
    summary: 'Transfer a Contact',
    description: 'Transfers a specific contact to another list.',
  })
  .input(
    z.object({
      from_list_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      contact_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      to_list_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsListId = os
  .route({
    method: 'GET',
    path: '/lists/{list_id}',
    tags: ['Contact Lists'],
    summary: 'Get a specific contact list',
  })
  .input(
    z.object({
      list_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putListsListId = os
  .route({
    method: 'PUT',
    path: '/lists/{list_id}',
    tags: ['Contact Lists'],
    summary: 'Update a specific contact list',
  })
  .input(
    z.object({
      list_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      list_name: z.string().meta({ description: 'Your new contact list name.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteListsListId = os
  .route({
    method: 'DELETE',
    path: '/lists/{list_id}',
    tags: ['Contact Lists'],
    summary: 'Delete a specific contact list',
  })
  .input(
    z.object({
      list_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsListIdContacts = os
  .route({
    method: 'GET',
    path: '/lists/{list_id}/contacts',
    tags: ['Contacts'],
    summary: 'Get all Contacts in a List',
  })
  .input(
    z.object({
      list_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListsListIdContacts = os
  .route({
    method: 'POST',
    path: '/lists/{list_id}/contacts',
    tags: ['Contacts'],
    summary: 'Create a new contact',
    description:
      'Note that the fields `phone_number`, `fax_number` and email` are all optional; however at least one of them must be specified, otherwise the API call will fail.',
  })
  .input(
    z.object({
      list_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      address_city: z.string().meta({ description: 'Contact city.' }).exactOptional(),
      address_country: z
        .string()
        .meta({ description: 'Contact two-letter country code defined in ISO 3166.' })
        .exactOptional(),
      address_line_1: z.string().meta({ description: 'Contact address line 1.' }).exactOptional(),
      address_line_2: z.string().meta({ description: 'Contact address line 2.' }).exactOptional(),
      address_postal_code: z.string().meta({ description: 'Contact postal code.' }).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsListIdContactsContactId = os
  .route({
    method: 'GET',
    path: '/lists/{list_id}/contacts/{contact_id}',
    tags: ['Contacts'],
    summary: 'Get a specific contact',
  })
  .input(
    z.object({
      list_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      contact_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putListsListIdContactsContactId = os
  .route({
    method: 'PUT',
    path: '/lists/{list_id}/contacts/{contact_id}',
    tags: ['Contacts'],
    summary: 'Update a specific contact',
  })
  .input(
    z.object({
      list_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      contact_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      address_city: z.string().meta({ description: 'Contact city.' }).exactOptional(),
      address_country: z
        .string()
        .meta({ description: 'Contact two-letter country code defined in ISO 3166.' })
        .exactOptional(),
      address_line_1: z.string().meta({ description: 'Contact address line 1.' }).exactOptional(),
      address_line_2: z.string().meta({ description: 'Contact address line 2.' }).exactOptional(),
      address_postal_code: z.string().meta({ description: 'Contact postal code.' }).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteListsListIdContactsContactId = os
  .route({
    method: 'DELETE',
    path: '/lists/{list_id}/contacts/{contact_id}',
    tags: ['Contacts'],
    summary: 'Delete a specific contact',
  })
  .input(
    z.object({
      list_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      contact_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsListIdExportFilenameFilename = os
  .route({
    method: 'GET',
    path: '/lists/{list_id}/export?filename={filename}',
    tags: ['Contact Lists'],
    summary: 'Export Contacts List',
  })
  .input(z.object({ filename: z.string(), list_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListsListIdImport = os
  .route({
    method: 'POST',
    path: '/lists/{list_id}/import',
    tags: ['Contact Lists'],
    summary: 'Import Contacts to List',
  })
  .input(
    z.object({
      list_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      field_order: z
        .array(z.any())
        .meta({ description: 'Your field order for your contact import file.' }),
      file_url: z.string().meta({ description: 'Path to your CSV import file.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListsListIdImportCsvPreview = os
  .route({
    method: 'POST',
    path: '/lists/{list_id}/import-csv-preview',
    tags: ['Contact Lists'],
    summary: 'Show CSV Import File Preview',
    description: 'Show first row of the csv import file.',
  })
  .input(
    z.object({
      list_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      file_url: z.string().meta({ description: 'Path to your CSV import file.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsListIdImportFields = os
  .route({
    method: 'GET',
    path: '/lists/{list_id}/import-fields',
    tags: ['Contact Lists'],
    summary: 'Get List of Acceptable Import Fields',
  })
  .input(z.object({ list_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putListsListIdRemoveDuplicates = os
  .route({
    method: 'PUT',
    path: '/lists/{list_id}/remove-duplicates',
    tags: ['Contact Lists'],
    summary: 'Remove Duplicate Contacts',
  })
  .input(
    z.object({
      list_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      fields: z
        .array(z.any())
        .meta({ description: "List of Contact's fields to be used for checking." }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putListsListIdRemoveOptedOutContactsOptOutListId = os
  .route({
    method: 'PUT',
    path: '/lists/{list_id}/remove-opted-out-contacts/{opt_out_list_id}',
    tags: ['Contacts'],
    summary: 'Remove Opted Out Contacts',
  })
  .input(
    z.object({
      list_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      opt_out_list_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
