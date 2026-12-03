import { os } from '@orpc/server'
import { type } from 'arktype'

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
  .input(type({ list_name: type('string').describe('Your contact list name.') }))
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
    type({
      from_list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      contact_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      to_list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'list_name?': type('string').describe('Your new contact list name.'),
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
    type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'address_city?': type('string').describe('Contact city.'),
      'address_country?': type('string').describe(
        'Contact two-letter country code defined in ISO 3166.',
      ),
      'address_line_1?': type('string').describe('Contact address line 1.'),
      'address_line_2?': type('string').describe('Contact address line 2.'),
      'address_postal_code?': type('string').describe('Contact postal code.'),
      'address_state?': type('string').describe('Contact state.'),
      'custom_1?': type('string').describe('Contact custom 1 text.'),
      'custom_2?': type('string').describe('Contact custom 2 text.'),
      'custom_3?': type('string').describe('Contact custom 3 text.'),
      'custom_4?': type('string').describe('Contact custom 4 text.'),
      'email?': type('string').describe('Contact email.'),
      'fax_number?': type('string').describe('Contact fax number.'),
      'first_name?': type('string').describe('Contact firstname.'),
      'last_name?': type('string').describe('Contact lastname.'),
      'organization_name?': type('string').describe('Your organization name.'),
      phone_number: type('string').describe('Contact phone number in E.164 format.'),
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
    type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      contact_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
    type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      contact_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'address_city?': type('string').describe('Contact city.'),
      'address_country?': type('string').describe(
        'Contact two-letter country code defined in ISO 3166.',
      ),
      'address_line_1?': type('string').describe('Contact address line 1.'),
      'address_line_2?': type('string').describe('Contact address line 2.'),
      'address_postal_code?': type('string').describe('Contact postal code.'),
      'address_state?': type('string').describe('Contact state.'),
      'custom_1?': type('string').describe('Contact custom 1 text.'),
      'custom_2?': type('string').describe('Contact custom 2 text.'),
      'custom_3?': type('string').describe('Contact custom 3 text.'),
      'custom_4?': type('string').describe('Contact custom 4 text.'),
      'email?': type('string').describe('Contact email.'),
      'fax_number?': type('string').describe('Contact fax number.'),
      'first_name?': type('string').describe('Contact firstname.'),
      'last_name?': type('string').describe('Contact lastname.'),
      'organization_name?': type('string').describe('Contact organization name.'),
      'phone_number?': type('string').describe('Contact phone number in E.164 format.'),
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
    type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      contact_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
  .input(type({ filename: type('string'), list_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListsListIdImport = os
  .route({
    method: 'POST',
    path: '/lists/{list_id}/import',
    tags: ['Contact Lists'],
    summary: 'Import Contacts to List',
  })
  .input(
    type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      field_order: type('unknown[]').describe('Your field order for your contact import file.'),
      file_url: type('string').describe('Path to your CSV import file.'),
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
    type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      file_url: type('string').describe('Path to your CSV import file.'),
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
  .input(type({ list_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putListsListIdRemoveDuplicates = os
  .route({
    method: 'PUT',
    path: '/lists/{list_id}/remove-duplicates',
    tags: ['Contact Lists'],
    summary: 'Remove Duplicate Contacts',
  })
  .input(
    type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      fields: type('unknown[]').describe("List of Contact's fields to be used for checking."),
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
    type({
      list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      opt_out_list_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
