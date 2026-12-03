import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.pipe(
      v.object({ list_name: v.pipe(v.string(), v.description('Your contact list name.')) }),
      v.metadata({ examples: [{ list_name: 'ListCT3QrVL4od' }] }),
    ),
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
    v.object({
      from_list_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      contact_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      to_list_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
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
    v.object({
      list_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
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
    v.object({
      list_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      list_name: v.optional(v.pipe(v.string(), v.description('Your new contact list name.'))),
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
    v.object({
      list_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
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
    v.object({
      list_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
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
    v.object({
      list_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsListIdContactsContactId = os
  .route({
    method: 'GET',
    path: '/lists/{list_id}/contacts/{contact_id}',
    tags: ['Contacts'],
    summary: 'Get a specific contact',
  })
  .input(
    v.object({
      list_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      contact_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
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
    v.object({
      list_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      contact_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteListsListIdContactsContactId = os
  .route({
    method: 'DELETE',
    path: '/lists/{list_id}/contacts/{contact_id}',
    tags: ['Contacts'],
    summary: 'Delete a specific contact',
  })
  .input(
    v.object({
      list_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      contact_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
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
  .input(v.object({ filename: v.string(), list_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListsListIdImport = os
  .route({
    method: 'POST',
    path: '/lists/{list_id}/import',
    tags: ['Contact Lists'],
    summary: 'Import Contacts to List',
  })
  .input(
    v.object({
      list_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      field_order: v.pipe(
        v.array(v.any()),
        v.description('Your field order for your contact import file.'),
      ),
      file_url: v.pipe(v.string(), v.description('Path to your CSV import file.')),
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
    v.object({
      list_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      file_url: v.pipe(v.string(), v.description('Path to your CSV import file.')),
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
  .input(v.object({ list_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putListsListIdRemoveDuplicates = os
  .route({
    method: 'PUT',
    path: '/lists/{list_id}/remove-duplicates',
    tags: ['Contact Lists'],
    summary: 'Remove Duplicate Contacts',
  })
  .input(
    v.object({
      list_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      fields: v.pipe(
        v.array(v.any()),
        v.description("List of Contact's fields to be used for checking."),
      ),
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
    v.object({
      list_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      opt_out_list_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
